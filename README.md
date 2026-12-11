
# KeyCheck — Password Strength UI

A reusable password strength checker built with React and TypeScript for the CREARE MIND Frontend Development Assessment.

## Live Demo
https://password-strength-ui.vercel.app/

## Features
- Live password validation.
- Rule-by-rule feedback.
- Two selectable password rule datasets.
- Show/hide password functionality.
- Responsive and accessible UI.
- Password is not stored or transmitted.

## Tech Stack
- React 18
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library

## Installation

```bash
npm install
npm run dev
```

## Testing

```bash
npm test
npm run build
```

## Privacy
Password input remains in temporary React component state. No backend or API is used.

## Limitation
Strength is calculated using rule completion, not cryptographic entropy. This is a frontend prototype, not a complete authentication system.
