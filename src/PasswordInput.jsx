import { useId, useState } from "react";

export function PasswordInput() {
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <div className="password-input">
      <label className="password-input__label" htmlFor={id}>
        Пароль
      </label>
      <div className="password-input__row">
        <span className="password-input__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </span>
        <input
          id={id}
          className="password-input__field"
          type={visible ? "text" : "password"}
          placeholder="Введіть пароль"
          aria-label="Пароль"
          data-testid="password-field"
          autoComplete="current-password"
        />
        <button
          type="button"
          className="password-input__toggle"
          onClick={() => setVisible((v) => !v)}
        >
          Показати/Приховати
        </button>
      </div>
      <p className="password-input__hint">
        Натисніть кнопку, щоб тимчасово показати символи для перевірки вводу.
      </p>
    </div>
  );
}
