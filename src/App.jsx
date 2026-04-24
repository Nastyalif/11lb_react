import { PasswordInput } from "./PasswordInput";
import "./App.css";

function App() {
  return (
    <main className="app">
      <div className="app__noise" aria-hidden="true" />
      <div className="app__grid" aria-hidden="true" />

      <div className="app__shell">
        <header className="app__header">
          <div className="app__header-top">
            <span className="app__badge">Варіант 7</span>
            <span className="app__badge app__badge--muted">Веб-технології</span>
          </div>
          <h1 className="app__title">
            Лабораторна робота{" "}
            <span className="app__title-num">№11</span>
          </h1>
          <p className="app__lead">
            Тестування у середовищі React: <strong>Vitest</strong> для юніт-тестів та{" "}
            <strong>React Testing Library</strong> для компонентів.
          </p>

          <ul className="app__stack">
            <li className="app__stack-item">
              <span className="app__stack-dot" />
              Vite
            </li>
            <li className="app__stack-item">
              <span className="app__stack-dot" />
              Vitest
            </li>
            <li className="app__stack-item">
              <span className="app__stack-dot" />
              RTL
            </li>
          </ul>
        </header>

        <section className="app__card" aria-labelledby="demo-heading">
          <div className="app__card-glow" aria-hidden="true" />
          <div className="app__card-head">
            <h2 id="demo-heading" className="app__card-title">
              Демо компонента
            </h2>
            <p className="app__card-desc">
              Поле пароля з перемиканням видимості символів — як у завданні для компонента{" "}
              <code className="app__code">PasswordInput</code>.
            </p>
          </div>
          <div className="app__card-body">
            <PasswordInput />
          </div>
        </section>

        <section className="app__meta" aria-label="Що перевіряється тестами">
          <article className="app__meta-block">
            <h3 className="app__meta-title">filterAdults</h3>
            <p className="app__meta-text">
              Чиста функція відбору користувачів з віком <span className="app__kbd">≥ 18</span>.
            </p>
          </article>
          <article className="app__meta-block">
            <h3 className="app__meta-title">PasswordInput</h3>
            <p className="app__meta-text">
              Рендер інпута та кнопки, перемикання <span className="app__kbd">type</span> між{" "}
              <span className="app__kbd">password</span> і <span className="app__kbd">text</span>.
            </p>
          </article>
        </section>

        <footer className="app__footer">
          <span className="app__footer-brand">lb_11</span>
          <span className="app__footer-sep" aria-hidden="true" />
          <span>npm run test</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
