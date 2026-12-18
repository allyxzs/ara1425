import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, chartSvg, demo, DEMO_INPUT } from "../src/reentry.ts";
import { makeServer } from "../src/servidor.ts";

test("demo capsule: ballistic coefficient and corridor", () => {
  const r = analyze(DEMO_INPUT);
  assert.ok(Math.abs(r.ballistic_coefficient_kg_m2 - 474.36) < 1);
  assert.ok(r.corridor_shallow_deg > r.corridor_steep_deg);
  assert.equal(r.verdict, "in_corridor");
});
test("demo peak deceleration and heating are textbook-plausible", () => {
  const r = analyze(DEMO_INPUT);
  assert.ok(Math.abs(r.peak_decel_g - 11.06) < 0.2, String(r.peak_decel_g));
  assert.ok(r.peak_heating_w_cm2 > 50 && r.peak_heating_w_cm2 < 300, String(r.peak_heating_w_cm2));
  assert.ok(r.peak_altitude_km > 30 && r.peak_altitude_km < 60);
});
test("steeper entry: more g, more heating", () => {
  const shallow = analyze({ ...DEMO_INPUT, flight_path_angle_deg: -3 });
  const steep = analyze({ ...DEMO_INPUT, flight_path_angle_deg: -8 });
  assert.ok(steep.peak_decel_g > shallow.peak_decel_g);
  assert.ok(steep.peak_heating_w_cm2 > shallow.peak_heating_w_cm2);
  assert.equal(steep.verdict, "too_steep");
});
test("too shallow verdict", () => {
  assert.equal(analyze({ ...DEMO_INPUT, flight_path_angle_deg: -1.5 }).verdict, "too_shallow");
});
test("parachute terminal velocity and descent time", () => {
  const r = analyze(DEMO_INPUT);
  assert.ok(Math.abs(r.terminal_velocity_m_s - 13.04) < 0.2);
  assert.ok(r.descent_time_min > 5 && r.descent_time_min < 12);
  const bigger = analyze({ ...DEMO_INPUT, parachute_area_m2: 4000 });
  assert.ok(bigger.terminal_velocity_m_s < r.terminal_velocity_m_s);
});
test("validation", () => {
  assert.throws(() => analyze({ ...DEMO_INPUT, mass_kg: 0 }));
  assert.throws(() => analyze({ ...DEMO_INPUT, flight_path_angle_deg: 2 }));
  assert.throws(() => analyze({ ...DEMO_INPUT, flight_path_angle_deg: -40 }));
});
test("chart deterministic, demo fixed", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("#f87171"));
  assert.deepEqual(demo().result, analyze(DEMO_INPUT));
});
test("HTTP health, demo and POST", async () => {
  const srv = makeServer();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const addr = srv.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1425", porta: 14250 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(d.result.verdict, "in_corridor");
    const post = await fetch(`http://127.0.0.1:${port}/api/reentry`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...DEMO_INPUT, flight_path_angle_deg: -9 }),
    });
    const out = await post.json() as any;
    assert.equal(out.result.verdict, "too_steep");
  } finally {
    srv.close();
  }
});
