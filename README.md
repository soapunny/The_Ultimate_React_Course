# The Ultimate React Course

## Fundamentals

- components
- JSX
- props
- state
- forms

## Intermediate

- data fetching
- useEffect hooks
- custom hooks

## Advanced

- reducers
- performance optimization
- React Router
- Redux
- Modern Redux Toolkit

## Professional Dev

- Build projects using
  - Redux
  - Tailwind
  - React Query
  - Superbase

---

# Study Log

## 2026-12-17 — Setting up the development environment

### CodeSandbox vs. local setup

- **CodeSandbox** (codesandbox.io) is an online editor that runs React in the browser with no setup. Lecturers recommend it so beginners can skip installation.
- I use **VS Code locally** instead, which is what most developers use every day.

### Why Node.js is needed

- The **browser** runs the finished React app.
- **Node.js** runs the development tools:
  - `npm` downloads packages (React, react-scripts, ...)
  - `npm start` runs a local dev server with auto-reload
  - Converts JSX (`<h1>Hello</h1>`) into plain JavaScript the browser understands
- Check the version with `node -v` (mine: v24).

### Project setup (matching the lecturer)

- Lecturer uses **React 18** + **react-scripts 4**.
- I use **React 18** + **react-scripts 5**, because react-scripts 4 crashes on Node 17+ (OpenSSL error). The React code is the same.
- Each course project lives in **its own folder** with its own `package.json`:

```
the_ultimate_react_course/
├── README.md
└── my-first-react-app/
    ├── package.json
    ├── public/index.html   ← page React renders into (<div id="root">)
    └── src/
        ├── index.js        ← starts React and renders <App />
        └── App.js          ← main component
```

### Running a project

```bash
cd my-first-react-app   # the root folder is NOT a project
npm install             # first time only
npm start               # opens http://localhost:3000
```

- Do **not** run `npm audit fix --force`, because it can break react-scripts.

### index.js and App.js

- `App.js` defines a component and exports it: `export default App;`
- `index.js` imports it (`import App from "./App";`) and renders it with `ReactDOM.createRoot(...).render(<App />)`.

### Reading console.log (browser DevTools on Mac)

| Browser       | Console shortcut |
| ------------- | ---------------- |
| Chrome / Edge | `⌘ + ⌥ + J`      |
| Firefox       | `⌘ + ⌥ + K`      |
| Safari        | `⌘ + ⌥ + C`      |

- `console.log` output appears in the **browser** console, not the VS Code terminal.
- Logs show **twice** in development because of `<React.StrictMode>`. This is normal.
