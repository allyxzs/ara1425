# ARA 1425 · Reentry Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Entry corridor, peak heating and parachute descent — with honest approximations.**

![print](assets/print.png)

## What it does

Ballistic-entry planning with textbook physics: ballistic coefficient, a speed-dependent entry corridor with skip-out / too-steep verdicts, Allen–Eggers peak deceleration, Sutton–Graves peak heating, and parachute terminal velocity with descent time. The red heat-shield arc fills as the capsule rides the corridor; steepen the angle and watch g and heating climb together.

![chart](assets/grafico.svg)

## Demo (real output)

```
$ ./bin/ara1425 demo
Reentry Planner — demo capsule
ballistic_coefficient_kg_m2: 474.36
corridor_shallow_deg: -3.26
corridor_steep_deg: -6.46
peak_decel_g: 11.056
peak_heating_w_cm2: 119.03
peak_altitude_km: 40.22
terminal_velocity_m_s: 13.043
descent_time_min: 7.843
verdict: in_corridor
```

## Run it

Standard library only, zero dependencies. The server binds to `127.0.0.1:14250` only.

```sh
./bin/ara1425 demo                 # deterministic offline demo
./bin/ara1425 reentry exemplo/reentry.json
./bin/ara1425 serve                # http://127.0.0.1:14250  (EN/PT/ES selector)
make check                        # tests + chart diff + demo + example
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1425","porta":14250}`
- `GET /api/demo` → fixed demo input + result
- `POST /api/reentry` → JSON body with the input fields, JSON result with a `verdict` code

## Tests

Tests cover the core math, the HTTP API and the three languages (EN/PT/ES dictionaries with identical keys, READMEs linked).

## Privacy

Local-first: no external network, no CDN, no telemetry. Your inputs never leave this machine.

## Honest limits

Allen–Eggers / Sutton–Graves textbook approximations with an exponential atmosphere. Educational only — never for designing real reentry vehicles.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
