# ARA 1425 · Reentry Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Corredor de entrada, calentamiento máximo y descenso en paracaídas — con aproximaciones honestas.**

![print](assets/print.png)

## Qué hace

Planificación de entrada balística con física de libro de texto: coeficiente balístico, corredor de entrada dependiente de la velocidad con veredictos de rebote / demasiado empinado, desaceleración máxima Allen–Eggers, calentamiento máximo Sutton–Graves y velocidad terminal del paracaídas con tiempo de descenso. El arco rojo del escudo se llena mientras la cápsula cruza el corredor; inclina el ángulo y mira cómo g y calentamiento suben juntos.

![chart](assets/grafico.svg)

## Demo (salida real)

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

## Cómo ejecutarlo

Solo biblioteca estándar, cero dependencias. El servidor escucha solo en `127.0.0.1:14250`.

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

## Pruebas

Las pruebas cubren las matemáticas centrales, la API HTTP y los tres idiomas (diccionarios EN/PT/ES con las mismas claves, READMEs enlazados).

## Privacidad

Local y privado: sin red externa, sin CDN, sin telemetría. Tus entradas nunca salen de esta máquina.

## Límites honestos

Aproximaciones de libro Allen–Eggers / Sutton–Graves con atmósfera exponencial. Solo educativo — nunca para diseñar vehículos reales de reentrada.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
