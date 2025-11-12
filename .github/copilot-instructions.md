## Guidance for AI coding agents working on the `my-portfolio` repository

This project is a small Create React App (CRA) scaffold. Keep changes focused, minimal, and in-line with CRA conventions.

High-level architecture
- Single-page React application created by CRA. Key files:
  - `src/index.js` — React entrypoint that mounts the app.
  - `src/App.js` — main app component; small demo UI.
  - `public/index.html` — HTML template.
- No backend or API integration in this repository; anything that requires networked services is out of scope unless clearly added.
 
Notes from the codebase:
- `src/App.test.js` shows the test pattern: render `App` and assert text exists using `@testing-library/react`.
- Styling is kept in `src/App.css` and `src/index.css`; prefer local component CSS files under `src/` when adding new styles.

Developer workflows and commands
- Run locally: `npm start` (uses `react-scripts start`).
- Build for production: `npm run build`.
- Run tests: `npm test` (CRA test runner).
- Eject: `npm run eject` (one-way; avoid unless necessary).

Project-specific conventions and patterns
- Keep components functional and use React hooks if adding state.
- CSS is simple: `src/App.css` and `src/index.css` control styles.
- Testing uses `react-scripts` + `@testing-library` packages; look at `src/App.test.js` for examples.

Integration points and external deps
- Dependencies are listed in `package.json`; the app uses `react`, `react-dom`, `react-scripts`, and `web-vitals`.
- No CI config, environment variables, or external services in the repo.

When editing code
- Preserve CRA file structure; avoid modifying generated build configs unless the user asks to eject.
- Run `npm test` after edits that affect behavior.
- Keep imports relative and consistent with existing files.

Examples
- Add a new component: create `src/components/MyComponent.js`, export default, import from `App.js`.
- Add tests alongside components as `Component.test.js` using `@testing-library/react`.

If unclear, ask the user which behavior they want changed before making broad edits.

---

If you'd like, I can expand this to include: sample PR template suggestions, example component + test scaffolding, or CI actions for running tests and linting.