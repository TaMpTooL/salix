# Privacy and security rules

These are the project's own rules: what the code must always do. They are not the privacy
policy shown in the stores (that comes in Phase 8 and is built on these rules).

The promise to users: **your pay, your shifts and your tax card never leave your phone.**

## 1. Data stays on the device
- Everything the person types or imports is stored only on their phone.
- No account, no login, no email address, no phone number. The app works fully without one.
- No ads, no analytics, no crash reporting, no tracking, no third-party SDKs that send data.
  (They would each need consent popups and would break the promise above.)
- Storage goes through one module, so it can be encrypted, migrated and cleared in one place.
- "Delete all my data" is always one tap away and really deletes everything.

## 2. Network calls are the exception, and each one is decided on purpose
- The app may only talk to servers listed in the Content-Security-Policy (`connect-src` in
  `www/index.html`) and from files listed in `tests/privacy.test.js`. Both start empty.
- Adding one needs: a written reason here, the smallest possible data, no personal data in URLs
  (only in the request body, over HTTPS), and nothing stored or logged on the server.
- Planned exceptions (not built yet):
  - **Calendar import**: fetching a calendar link the person pasted, only when some calendar
    systems block the phone from fetching it directly. The server passes the file through and
    keeps nothing.
  - **Sync between devices (Premium)**: end-to-end encrypted on the phone (AES-GCM, WebCrypto)
    with a key only the person's devices have. The server only sees scrambled bytes and deletes
    them after delivery or after a short time.
  - **Purchases (Premium)**: handled by Google Play and the App Store themselves. We don't run
    our own accounts; "Restore purchase" uses the store account.

## 3. Sharing is in the person's hands
- Anything shared (a template, a backup, a move link) is created only when the person asks.
- Templates and invite links contain pay rules only: never tax, pension choices, dates, shifts,
  names or calendar links.
- A link that carries personal data keeps it after `#`, so it is never sent to a server.

## 4. Secure code
- No `innerHTML`, `eval` or `new Function`: text is always shown as text.
- No scripts or styles from other servers; everything ships inside the app.
- Every value read from storage, a file or a link is checked and cleaned before use.
- Secrets (signing keys, API keys, passwords) are never committed. `.gitignore` blocks the
  common file types, and anything else secret lives outside the project folder.
- Real payslips, calendars or personal data never go into the repository. Tests use made-up
  data, or numbers only.

## 5. Save storage and data
- Store only what's needed to calculate: no copies of whole calendar files, no history the person
  didn't ask for. Old data can be cleaned up by the person.
- The app works offline; the network is only used for the exceptions above.

`tests/privacy.test.js` checks the parts of these rules that a computer can check, on every `npm test`.
