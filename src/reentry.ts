// Reentry core: Allen-Eggers ballistic entry + Sutton-Graves heating.
// Educational approximations with an exponential atmosphere (H = 7.2 km).

export interface ReentryInput {
  mass_kg: number;
  diameter_m: number;
  cd: number;
  entry_velocity_km_s: number;
  flight_path_angle_deg: number;
  nose_radius_m: number;
  parachute_area_m2: number;
  deploy_alt_km: number;
}

export interface ReentryResult {
  ballistic_coefficient_kg_m2: number;
  corridor_shallow_deg: number;
  corridor_steep_deg: number;
  peak_decel_g: number;
  peak_heating_w_cm2: number;
  peak_altitude_km: number;
  terminal_velocity_m_s: number;
  descent_time_min: number;
  verdict: string;
}

export const DEMO_INPUT: ReentryInput = {
  mass_kg: 8500, diameter_m: 3.9, cd: 1.5, entry_velocity_km_s: 7.8,
  flight_path_angle_deg: -4.0, nose_radius_m: 3.0,
  parachute_area_m2: 1000, deploy_alt_km: 8,
};

const G0 = 9.80665;
const H = 7200; // scale height, m
const RHO0 = 1.225; // sea-level density, kg/m3
const CHUTE_CD = 0.8;

function pos(name: string, v: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v <= 0) {
    throw new Error(name + " must be a positive number");
  }
  return v;
}
const r2 = (v: number): number => Math.round(v * 100) / 100;
const r3 = (v: number): number => Math.round(v * 1000) / 1000;

export function analyze(inp: ReentryInput): ReentryResult {
  const mass = pos("mass_kg", inp.mass_kg);
  const diameter = pos("diameter_m", inp.diameter_m);
  const cd = pos("cd", inp.cd);
  const vKms = pos("entry_velocity_km_s", inp.entry_velocity_km_s);
  const nose = pos("nose_radius_m", inp.nose_radius_m);
  const chute = pos("parachute_area_m2", inp.parachute_area_m2);
  const deployKm = pos("deploy_alt_km", inp.deploy_alt_km);
  const gamma = inp.flight_path_angle_deg;
  if (typeof gamma !== "number" || !Number.isFinite(gamma) || gamma >= 0 || gamma <= -30) {
    throw new Error("flight_path_angle_deg must be between -30 and 0");
  }
  const area = Math.PI * (diameter / 2) ** 2;
  const beta = mass / (cd * area);
  // Corridor model: center steepens with entry speed, width narrows.
  const center = Math.max(-9, Math.min(-3, -(4.5 + 0.45 * (vKms - 7))));
  const half = Math.max(0.7, 1.6 - 0.12 * Math.max(0, vKms - 7.8));
  const shallow = center + half;
  const steep = center - half;
  const s = Math.abs(Math.sin((gamma * Math.PI) / 180));
  const v = vKms * 1000;
  const peakDecelG = (v * v * s) / (2 * Math.E * H) / G0;
  const rhoPeak = (beta * s) / H;
  const peakAltKm = (H * Math.log(RHO0 / rhoPeak)) / 1000;
  // Peak heating occurs higher/faster: rho = beta*s/(3H), v scaled by exp(-1/6).
  const rhoQ = (beta * s) / (3 * H);
  const vQ = v * Math.exp(-1 / 6);
  const peakHeating = 1.83e-8 * Math.sqrt(rhoQ / nose) * vQ ** 3; // W/cm2
  const terminal = Math.sqrt((2 * mass * G0) / (RHO0 * CHUTE_CD * chute));
  const descentMin = ((2 * H) / terminal) * (1 - Math.exp(-(deployKm * 1000) / (2 * H))) / 60;
  const verdict = gamma > shallow ? "too_shallow" : gamma < steep ? "too_steep" : "in_corridor";
  return {
    ballistic_coefficient_kg_m2: r2(beta),
    corridor_shallow_deg: r3(shallow),
    corridor_steep_deg: r3(steep),
    peak_decel_g: r3(peakDecelG),
    peak_heating_w_cm2: r2(peakHeating),
    peak_altitude_km: r2(peakAltKm),
    terminal_velocity_m_s: r3(terminal),
    descent_time_min: r3(descentMin),
    verdict,
  };
}

export function demo(): { input: ReentryInput; result: ReentryResult; reference_date: string } {
  return { input: { ...DEMO_INPUT }, result: analyze(DEMO_INPUT), reference_date: "2026-12-18" };
}

export function chartSvg(): string {
  const angles = [-3, -4, -5, -6, -8];
  const bars = angles.map((ang) => ({
    label: "gamma " + ang + " deg",
    value: analyze({ ...DEMO_INPUT, flight_path_angle_deg: ang }).peak_decel_g,
  }));
  const mx = Math.max(...bars.map((b) => b.value));
  let rows = "";
  bars.forEach((b, i) => {
    const y = 70 + i * 54;
    const w = Math.round((430 * b.value) / mx);
    rows += `<text x="24" y="${y + 20}" fill="#c9d6e2" font-size="15">${b.label}</text>` +
      `<rect x="250" y="${y}" width="${w}" height="26" rx="13" fill="#f87171"/>` +
      `<text x="${262 + w}" y="${y + 20}" fill="#f2f6fb" font-size="15" font-weight="bold">${b.value.toFixed(1)} g</text>`;
  });
  const h = 70 + bars.length * 54 + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 ${h}" font-family="system-ui,sans-serif">` +
    `<rect width="820" height="${h}" rx="24" fill="#0a0f16"/>` +
    `<text x="24" y="42" fill="#f2f6fb" font-size="21" font-weight="bold">Peak deceleration vs flight-path angle (demo capsule)</text>` +
    rows + "</svg>\n";
}
