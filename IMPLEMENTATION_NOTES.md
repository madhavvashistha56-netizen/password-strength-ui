# Detailed Implementation Notes — KeyCheck Password Strength UI

## 1. Assignment understanding
The assessment requests a standalone password-strength UI prototype for a fictional client. It must provide rule feedback without storing passwords, expose a reusable named component with typed props or documented inputs, use mock data, handle empty and invalid states, support reuse with a second dataset, and avoid console errors.

## 2. Solution overview
KeyCheck is a single-page React application. `PasswordStrength` is isolated from the page shell and receives a typed array of rules, an optional title, and an optional transient change callback. Each rule has a stable ID, user-facing label, and predicate function. The component evaluates the current input locally and displays per-rule status.

The dataset selector switches between a standard five-rule policy and an extended five-rule policy. This demonstrates component reuse without hard-coding one policy into the component.

## 3. Technology
- React 18 for component UI and local state.
- TypeScript for typed props and rule definitions.
- Vite for local development and production bundling.
- CSS for responsive styling.
- Vitest and React Testing Library for automated tests.

## 4. Component API
`PasswordStrength` accepts:
- `rules?: PasswordRule[]`
- `title?: string`
- `onPasswordChange?: (password: string) => void`

A `PasswordRule` contains `id`, `label`, and `test(password)`. The callback is optional and must only be used for transient UI coordination, never to persist or log credentials.

## 5. Password privacy
The input exists only in React component state while the page is open. There is no backend endpoint, network request, localStorage, sessionStorage, cookie, analytics, or console logging. The value is not added to a URL. Synthetic sample values are used in tests. This meets the assignment's prototype requirement not to store passwords.

## 6. Validation logic
The standard dataset checks 8+ characters, uppercase, lowercase, number, and special character. The extended dataset checks 10+ characters, mixed case, number, symbol, and no spaces. `evaluatePassword` maps configured predicates to boolean results. Empty input is explicitly treated as unmet for every rule. `getStrength` maps the passed-rule ratio to Not started, Weak, Fair, Good, or Strong. This is a visual rule-completion heuristic, not a cryptographic entropy estimate.

## 7. UI states
- Empty: placeholder, waiting label, helper text.
- Partial/invalid: unmet rules remain visible and progress updates.
- Success: all configured rules pass.
- Empty rules: explicit “No validation rules are configured” state.
- Visibility: accessible Show/Hide button.
- Dataset change: switches policy and resets the previous component input.

The task mentions loading and error states. Since this prototype is synchronous and local-only, no loading or network-error state is applicable. Adding fake loading would misrepresent the actual behavior. The implementation instead handles empty configuration and incomplete/invalid input. If an asynchronous service is added later, loading and service-error states should be added around that service.

## 8. Accessibility and responsive behavior
The input has a connected label and helper text. The strength meter uses progressbar semantics with numeric values. Feedback uses polite live status regions. The visibility control is keyboard-operable and has an accessible name. Visible focus styles, mobile layout adjustments, and reduced-motion support are included.

## 9. Testing
Automated tests cover empty input, weak/partial input, compliant sample input, second dataset, rule immutability, strength boundaries, visibility toggle, callback, and success feedback.

Run `npm test` and `npm run build` locally after `npm install`. Dependencies were not installed in the artifact-generation environment, so a successful build/test result is not claimed here.

## 10. Run locally
1. Install Node.js 18 or newer.
2. Extract the ZIP and open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Run `npm test`.
6. Run `npm run build`.

## 11. GitHub submission
From the project folder:
```bash
git init
git add .
git commit -m "Build reusable password strength UI prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/password-strength-ui.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your actual GitHub username. Make the repository public or grant evaluator access. The final GitHub URL must be submitted separately.

## 12. Limitations
The strength label is a simple rule heuristic, not an entropy estimate. The prototype does not check breached-password databases or implement server-side authentication. No loading state is needed for the current local synchronous implementation. Google Fonts is used for typography; remove the import if fully offline operation is required.
