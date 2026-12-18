# ARA 1425 · Reentry Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Corredor de entrada, aquecimento de pico e descida de paraquedas — com aproximações honestas.**

![print](assets/print.png)

## O que faz

Planejamento de entrada balística com física de livro-texto: coeficiente balístico, corredor de entrada dependente da velocidade com vereditos de ricochete / íngreme demais, desaceleração de pico Allen–Eggers, aquecimento de pico Sutton–Graves e velocidade terminal do paraquedas com tempo de descida. O arco vermelho do escudo se preenche enquanto a cápsula cruza o corredor; incline o ângulo e veja g e aquecimento subirem juntos.

![chart](assets/grafico.svg)

## Demo (saída real)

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

## Como rodar

Só biblioteca padrão, zero dependências. O servidor escuta só em `127.0.0.1:14250`.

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

## Testes

Os testes cobrem a matemática central, a API HTTP e os três idiomas (dicionários EN/PT/ES com as mesmas chaves, READMEs linkados).

## Privacidade

Local e privado: sem rede externa, sem CDN, sem telemetria. Suas entradas nunca saem desta máquina.

## Limites honestos

Aproximações de livro-texto Allen–Eggers / Sutton–Graves com atmosfera exponencial. Só educacional — nunca para projetar veículos reais de reentrada.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
