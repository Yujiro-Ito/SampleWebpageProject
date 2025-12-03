import "./App.css";

function App() {
  const headline = "Hello, Web!";
  const description = "TypeScript + React + Vite で作った最小構成のデモです。";
  const instructions = [
    "npm install",
    "npm run dev",
    "npm run deploy",
  ];

  return (
    <main className="app-root">
      <section className="hero">
        <p className="eyebrow">SampleWebpageProject</p>
        <h1>{headline}</h1>
        <p className="lead">{description}</p>
        <div className="cta-row">
          <a
            className="btn primary"
            href="https://github.com/Yujiro-Ito/SampleWebpageProject"
            target="_blank"
            rel="noreferrer"
          >
            GitHubを開く
          </a>
          <a className="btn secondary" href="https://vitejs.dev/guide/">
            Viteガイド
          </a>
        </div>
      </section>

      <section className="instructions">
        <h2>ローカル開発の手順</h2>
        <ol>
          {instructions.map((step) => (
            <li key={step}>
              <code>{step}</code>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

export default App;
