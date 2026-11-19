# Plan

A pay calculator for Danish employees: *see what you'll get paid before payday, whatever your
job, hours, payroll system or calendar, without your data leaving your phone.*

"Salix" is a working name. The final name, domain and app ID (`appId` in
`capacitor.config.json`, now the placeholder `com.example.salix`, which Google Play refuses on
purpose) must be chosen before the first store submission, because the app ID can never change.

Lønberegner (the Proshop colleagues' web app) stays as it is and is the prototype. Its tested
calculation is the starting point for the engine here, made general.

## Decisions (Phase 0)
- **Version 1 is for**: hourly and monthly-paid employees, private and public sector, any
  workplace, any payroll system. Freelancers, students on SU and similar groups come later.
- **Business model**: free, with an optional Premium.
  - Everything needed to see your correct pay is free forever (calculation, tax, holiday pay,
    pension, one job, shifts, payslip).
  - Premium is convenience and overview, never "the right number".
  - Subtle: no popups. A small "Premium" tag on Premium features, an offer only when someone
    taps one (with a free trial), and at most one gentle mention after the first payday.
  - No ads (they track people and break the privacy promise).
  - Every feature has a free/Premium switch, so things can move later without rebuilding.
- **Premium ideas** (not final):
  - more than one job, with main and secondary tax cards (hovedkort/bikort)
  - payslip check
  - year overview and tax forecast
  - encrypted sync
  - export
  - "what if" and goals
  - widget and reminders
  - extra themes and icons
- **Price** (first guess): about 19 kr/month or 129 kr/year, maybe a one-time purchase.
  Check VAT, CVR and tax rules before selling (Phase 8).

## Phases
| # | Phase | What "done" means |
|---|-------|-------------------|
| 0 | Decisions | Audience, business model (done). Budget and name shortlist still open. |
| 1 | New project | This repository: structure, tests, Capacitor, privacy rules. |
| 2 | Calculation engine | Hourly and monthly pay, supplements, overtime, tax card, frikort, AM-bidrag, ATP, pension, holiday pay, rounding per payroll system. Lønberegner's reference payslip passes. |
| 3 | Templates | "Make your own" plus a small library of agreements, each with source and date. |
| 4 | Getting shifts in | Easy manual entry, saved shifts, weekly patterns, a general calendar (.ics) import with guides per system. |
| 5 | Setup and look | Setup wizard for every job type, own look and logo, Danish and English, dark mode. |
| 6 | Android | Android Studio (on D:), test on a real phone. |
| 7 | iPhone | Built in the cloud (no Mac), tested via TestFlight. |
| 8 | Legal and stores | Final name, domain, trademark check, privacy policy, terms, store accounts and pages. |
| 9 | Testing | 12+ testers for 14 days (Google), TestFlight (Apple), people in different jobs. |
| 10 | Launch | Then one new group at a time. |
