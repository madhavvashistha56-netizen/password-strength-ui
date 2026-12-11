import { useMemo, useState } from "react";
import {
  analyzePasswordSecurity,
  evaluatePassword,
  generateStrongPassword,
  getStrength,
  type PasswordRule
} from "../lib/passwordRules";

type Props = {
  rules?: PasswordRule[];
  title?: string;
  onPasswordChange?: (password: string) => void;
};

export function PasswordStrength({
  rules = [],
  title = "Password requirements",
  onPasswordChange
}: Props) {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  const results = useMemo(() => evaluatePassword(password, rules), [password, rules]);
  const passed = results.filter(r => r.passed).length;
  const strength = getStrength(passed, results.length);
  const allPassed = results.length > 0 && passed === results.length;
  const security = useMemo(() => analyzePasswordSecurity(password), [password]);

  function update(value: string) {
    setPassword(value);
    setTouched(true);
    onPasswordChange?.(value);
  }

  function handleGenerate() {
    const generated = generateStrongPassword(rules, 14);
    setVisible(true);
    update(generated);
  }

  return (
    <div className="checker">
      <label className="field-label" htmlFor="password-input">
        Enter a password
      </label>
      <div className="password-field">
        <input
          id="password-input"
          type={visible ? "text" : "password"}
          value={password}
          onChange={e => update(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Type a password to test"
          autoComplete="new-password"
          aria-describedby="password-help strength-status"
          spellCheck={false}
        />
        <button
          type="button"
          className="visibility"
          onClick={() => setVisible(v => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          {visible ? "Hide" : "Show"}
        </button>
        <button
          type="button"
          className="visibility generate-btn"
          onClick={handleGenerate}
          aria-label="Generate strong password"
        >
          Generate
        </button>
      </div>
      <p id="password-help" className="hint">
        Use a unique password that you do not use elsewhere.
      </p>

      <div className="strength">
        <div className="meta">
          <span className="field-label">Password strength</span>
          <b id="strength-status" className={`level-${strength.level}`}>
            {strength.label}
          </b>
        </div>
        <div
          className="track"
          role="progressbar"
          aria-label="Password strength"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={strength.percent}
        >
          <span
            className={`fill level-${strength.level}`}
            style={{ width: `${strength.percent}%` }}
          />
        </div>
        <div className="meta hint">
          <span>
            {password ? `${passed} of ${results.length} checks passed` : "Waiting for input"}
          </span>
          <span>{strength.percent}%</span>
        </div>
        {password && (
          <div className="meta hint security-metrics">
            <span>Est. crack time: {security.crackTimeLabel}</span>
            <span>Entropy: ~{security.entropyBits} bits</span>
          </div>
        )}
      </div>

      {security.patternWarnings.length > 0 && (
        <div className="pattern-warning" role="alert">
          {security.patternWarnings.map(warn => (
            <p className="feedback" key={warn}>
              {warn}
            </p>
          ))}
        </div>
      )}

      <section className="rules" aria-labelledby="rules-title">
        <div className="meta">
          <h3 id="rules-title">{title}</h3>
          <span className="hint">
            {passed}/{results.length} complete
          </span>
        </div>
        {results.length === 0 ? (
          <p className="empty">No validation rules are configured.</p>
        ) : (
          <ul>
            {results.map(r => (
              <li className={r.passed ? "passed" : ""} key={r.id}>
                <span aria-hidden="true">{r.passed ? "✓" : "○"}</span>
                <span>{r.label}</span>
                <small>{r.passed ? "Met" : "To do"}</small>
              </li>
            ))}
          </ul>
        )}
      </section>

      {touched && password && !allPassed && (
        <p className="feedback" role="status">
          A few more improvements will make this password stronger.
        </p>
      )}
      {allPassed && (
        <p className="success" role="status">
          All checks passed. Nice work!
        </p>
      )}
      {!password && (
        <p className="hint">Start typing to see feedback for each rule.</p>
      )}
    </div>
  );
}