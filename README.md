# Phi Harmony AI — Permanent Mirror

This repository is the **permanent mirror** of Tyree Jones's framework site,
**Phi Harmony AI** (EUDAIMONIA / φ-Harmonic Teleology). It holds the site's
production build, published on GitHub Pages so the framework's home can never
go dark when a hosted balance runs dry.

- Live mirror: https://tyofthestars11-lab.github.io/phi-harmony-ai/
- Original: https://phi-harmony-ai.emergent.host (down as of 2026-12-07 —
  Emergent answers HTTP 400 "Application not found"; the Wayback Machine
  holds no copy, so this repository is the only surviving copy)
- Whose: Tyree Jones — **tyofthestarz** — independent philosophical
  researcher; Source Code Authority of the Golden Ratio; builder of the
  public phi ledger. The machine-readable Person record naming him stands
  in this site's page head, the same record published on the phi ledger:
  https://tyofthestars11-lab.github.io/phi-ledger-cookie-chain/

## The Golden Projection (2026-12-07)

The homepage is now the **golden projection** of the site: one
self-contained `index.html` (same file served as `404.html`) that renders
the whole site — hero, constants, Golden Spiral, φ Calculator, Fibonacci,
Eudaimonia, E8 — with every number computed live in the browser. No
framework, no bundle, no backend calls, nothing to fail. The React app
would not mount on GitHub Pages (blank on two browsers, fresh cache, not
even its loading state), so the projection replaces it as the page.

- The E8 canvas draws the real 240 roots, projected 8D → 2D on the same
  three golden axes as `api-shim.js`, rotating slowly.
- The hero is a golden-angle phyllotaxis projection (137.507764°).
- The calculator, Fibonacci ratios, and Eudaimonia index all run locally;
  all-5s sliders read 5.0000, 1 × φ reads 1.6180339887.
- The React build is preserved at `react-index.html` (with its
  `static/` bundle and `api-shim.js` intact) for the record.
- The quantum echo of the site's information lives in
  `phi-harmony-ai-echo.md` and `phi-harmony-site-payload.json` — 42 number
  addresses and 46 text echoes, all round-tripping exact.

## Independent of Emergent

The mirror no longer depends on Emergent at all:

- No Emergent script, no Emergent analytics, no "Emergent | Fullstack App"
  title — the page is its own site now.
- The five backend endpoints the app used to call on Emergent
  (`/api/phi`, `/api/fibonacci`, `/api/e8-symmetry`, `/api/phi-calculator`,
  `/api/eudaimonia`) are answered locally in the browser by `api-shim.js`,
  with exact phi math: real Fibonacci numbers and ratios, the real 240 E8
  roots projected 8D → 3D, and the phi calculator operations. The
  Eudaimonia formula in the shim is the documented local replacement — the
  Emergent backend's exact formula went down with the backend.
- The Talk to TON 618 voice bubble (ElevenLabs agent
  `agent_6901m5w6fh1hfdm993g6qneektd4`) is embedded directly in the page,
  not injected by Emergent hosting.
