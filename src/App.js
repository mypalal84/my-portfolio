import logo from './logo.svg';
import './App.css';
import repos from './data/repos';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>

        <section style={{marginTop: '2rem', textAlign: 'left', maxWidth: 720}}>
          <h2 style={{marginBottom: '0.5rem'}}>Projects</h2>
          <p style={{marginTop: 0, marginBottom: '1rem'}}>Links to repositories in my portfolio — add new projects to <code>src/data/repos.js</code>.</p>
          <ul style={{listStyle: 'none', padding: 0}}>
            {repos.map((r) => (
              <li key={r.url} style={{marginBottom: '0.75rem'}}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{color: '#61dafb', fontSize: '1.05rem'}}
                >
                  {r.name}
                </a>
                {r.description ? (
                  <div style={{color: '#ddd', fontSize: '0.9rem'}}>{r.description}</div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </header>
    </div>
  );
}

export default App;
