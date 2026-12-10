<<<<<<< HEAD
# KeyCheck — Password Strength UI

Standalone password-strength prototype for the CREARE MIND Frontend Development assessment.

## Features
- Live rule-by-rule feedback and strength meter.
- Two selectable rule datasets to demonstrate component reuse.
- Accessible show/hide password control.
- Empty, partial-input, success, and empty-rule states.
- Responsive layout, keyboard focus, and reduced-motion support.
- No backend, API, local/session storage, cookies, analytics, or password logging.

## Stack
React 18, TypeScript, Vite, CSS, Vitest, React Testing Library.

## Run
Requires Node.js 18+.
```bash
npm install
npm run dev
```
Then open the local URL printed by Vite.

## Verify
```bash
npm test
npm run build
```

## Reusable component API
```tsx
<PasswordStrength
  rules={myRules}
  title="My password requirements"
  onPasswordChange={(password) => {
    // Optional transient callback. Do not persist or log the value.
  }}
/>
```
Each rule has a stable `id`, a visible `label`, and a pure `test(password)` predicate. The component owns its input state and evaluates rules locally.

## Privacy
The input is held only in React state while the page is open. It is not persisted or transmitted. This is a UI prototype, not a substitute for server-side authentication policy or secure credential storage.

## Acceptance checklist
- [x] Rule feedback without storing passwords
- [x] Named reusable component with typed props
- [x] Mock rules and second dataset
- [x] Empty, partial and success states
- [x] Responsive and keyboard-operable controls
- [x] Automated unit and component tests
- [x] No real company integration
=======
# password-strength-ui
A reusable password strength checker built with React and TypeScript.
>>>>>>> ac7b4a79bccbbb66ddeee5f820d5b17d8bc9bfff
