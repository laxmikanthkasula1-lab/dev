import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="page">
      <section className="card" aria-labelledby="welcome-heading">
        <div className="brand-mark" aria-hidden="true">
          R
        </div>
        <p className="eyebrow">YOUR NEXT IDEA STARTS HERE</p>
        <h1 id="welcome-heading">Hello, React.</h1>
        <p className="intro">
          Your app is ready. Make yourself at home and start building something
          great.
        </p>
        <button className="counter" onClick={() => setCount((value) => value + 1)}>
          Clicked {count} {count === 1 ? "time" : "times"}
        </button>
        <p className="hint">A little interactivity, built in.</p>
      </section>
      <footer>Built with React and Vite</footer>
    </main>
  );
}

export default App;
