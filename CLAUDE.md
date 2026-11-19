# Salix (working name): notes for Claude

A general Danish pay calculator for Google Play and the App Store. It is not tied to one
workplace, payroll system or scheduling system. Plain HTML/CSS/JS (ES modules), no build step.
The web code runs in the phone app through Capacitor. Plan and decisions: `docs/PLAN.md`.
Privacy and security rules: `docs/PRIVACY.md`. **Read both before changing anything.**

The prototype is Lønberegner (`D:\Projects\loenberegner`). Reuse its ideas and tested
calculations, but never copy Proshop-specific names or branding into this app, and never copy
any real personal data.

## Run and test
- `npm run dev` serves `www/` on http://localhost:5174 and prints a Wi-Fi address for a phone.
  (Lønberegner uses 5173, so both can run at once.)
- `npm test` runs every `tests/*.test.js` with Node's built-in test runner. It must pass before
  every commit. `tests/privacy.test.js` enforces the parts of `docs/PRIVACY.md` a computer can check.
- Capacitor: `npx cap sync` copies `www/` into the native projects. Those projects (`android/`,
  `ios/`) are added in Phases 6 and 7.

## Working with the user
- The user (Nicolaj) is new to programming. Explain changes in plain words, and say how to see them.
- Take the plan one phase at a time, and only start a phase when the user says so.
- Commit with a clear message after each finished change. Don't push unless the user asks.

## Layout
- `www/`: everything that ships inside the app.
  - `index.html`: markup. Its Content-Security-Policy allows only the app's own files.
  - `css/app.css`: all styling; colour tokens at the top, light and dark.
  - `js/main.js`: the starting point.
  - `js/engine/`: the pure calculation engine (no screen, no storage, no network), shared with
    the tests. Amounts are whole øre (integers). `money.js` has `toOre`, `pct`, `roundTo`
    (rounding per payroll system) and `formatKr`.
  - Planned:
    - `js/rules/`: agreement templates and payroll-system settings, as data.
    - `js/import/`: calendar import.
    - `js/ui/`: screens.
    - `js/store.js`: the one module that touches storage.
- `tests/`: `*.test.js` files (`node:test`). Use made-up data only.
- `scripts/dev-server.js`: local server, no dependencies.
- `capacitor.config.json`: `appId` is the placeholder `com.example.salix`. Google Play refuses
  it, so it can't be published by mistake. The real one is chosen in Phase 8 and can never change.

## Rules
- Follow `docs/PRIVACY.md`. In short:
  - data stays on the device;
  - no accounts, ads, analytics or trackers;
  - every network call is a written, deliberate exception;
  - no `innerHTML`/`eval`;
  - no external scripts or styles;
  - no secrets or real personal data in the repo.
- The engine calculates in whole øre and stays pure (no DOM).
- Rounding is a setting per payroll system (e.g. DataLøn: AM-bidrag to whole kroner, taxable
  income down to 10 kr, A-skat up to whole kroner), not hard-coded.
- Every UI text in Danish and English.
- Every feature that might become Premium is behind a free/Premium switch.
- When the stored data shape changes, add a migration.
- Phone-first: check at 390 px wide, light and dark mode, both languages.
