# Salix (working name)

A pay calculator app for Danish employees: hourly and monthly-paid, private and public sector.
It shows what you'll get paid before payday, and your data never leaves your phone.

**Status:** Phase 1, the project skeleton. See `docs/PLAN.md` for the whole plan.

## Try it
```bash
npm install
npm run dev
```
Open http://localhost:5174, or the Wi-Fi address it prints, on your phone.

## Test
```bash
npm test
```

## Folders
| Folder | What's in it |
|--------|--------------|
| `www/` | The app itself (HTML, CSS, JavaScript). This is what goes into the phone app. |
| `www/js/engine/` | The calculations. No screen, no storage, no network, so it can be tested on its own. |
| `tests/` | Automatic checks of the calculations and the privacy rules. |
| `docs/` | The plan (`PLAN.md`) and the privacy and security rules (`PRIVACY.md`). |
| `scripts/` | The local test server. |

The app is wrapped for Android and iPhone with [Capacitor](https://capacitorjs.com).
