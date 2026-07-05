<div align="center">

# 🎰 `solgrab-cabin`

### The arcade cabinet — SOLGRAB's browser game (Three.js + Rapier).

*No wallet. No signup. Playing in under ten seconds.*

![Vite](https://img.shields.io/badge/build-Vite-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/UI-React-61DAFB?logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/3D-Three.js-000000?logo=three.js)
![Rapier](https://img.shields.io/badge/physics-Rapier%2060Hz-blue)
![Mobile](https://img.shields.io/badge/mobile-joystick%20%2B%20drop-brightgreen)

</div>

---

## What is this

`solgrab-cabin` is the front of the machine: the fullscreen 3D claw game that runs in a browser tab. It renders the pile with Three.js and simulates it with Rapier at a fixed, seeded 60Hz step, so a grab is real physics rather than an animation. It records an input log per play and, in the degen room, submits `seed + inputLog + result` to the server for authoritative settlement via [`solgrab-toolkit`](../solgrab-toolkit).

Floor 1 (free arcade) runs fully client-side with soft rewards. Floor 2 (degen room) connects a wallet and plays for real SOL / $GRAB balls.

---

## Quick Start

```bash
git clone https://github.com/solgrab/solgrab-cabin.git
cd solgrab-cabin
pnpm install

pnpm dev        # local dev server (http://localhost:5173)
pnpm build      # production bundle -> dist/
pnpm preview    # preview the production build
```

| Script | What it does |
|---|---|
| `pnpm dev` | Vite dev server with HMR |
| `pnpm build` | Static production bundle for CDN deploy |
| `pnpm preview` | Serve the built bundle locally |

---

## Controls

| Input | Desktop | Mobile |
|---|---|---|
| Move gantry | `WASD` | virtual joystick (left) |
| Drop claw | `SPACE` | big DROP button (right) |
| Orbit camera | drag | drag |

---

## Screens

- **Main game** — coins/$GRAB/SOL HUD, aim timer, posted `WIN 1/5 · GRAND 1/50`, live grip-power meter.
- **Reveal** — the exact grabbed ball spins on a turntable, tap-to-crack, confetti burst, `PLAY AGAIN` / `SHARE WIN`.
- **Collection shelf** — lifetime pulls per tier + zonk count.
- **Deposit / withdraw** (Floor 2) — SOL or `$GRAB +25% BONUS`, pool wallet link, zero-fee withdraw.

*(Screenshots: `docs/screens/` — placeholder.)*

---

## Layout

```
solgrab-cabin/
├── README.md
├── package.json
├── index.html
└── src/
    ├── App.tsx               # shell: routes free arcade <-> degen room
    ├── machine/              # Three.js render + Rapier sim (placeholder)
    └── ui/                   # HUD, reveal, shelf, deposit modal (placeholder)
```

---

## License

MIT
