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

## 2026-12-17: Setup + first app (Advice app)

### Setup

- Local VS Code instead of CodeSandbox. **Node.js** runs the dev tools (`npm`, dev server, JSX → JS); the browser runs the app.
- **React 18 + react-scripts 5** (lecturer uses react-scripts 4, which crashes on Node 17+).
- One folder per project. Run it with `cd my-first-react-app && npm start`.
- `index.js` renders `<App />`; `App.js` holds the component.
- Console on Mac: `⌘ + ⌥ + C` (Safari; enable via Settings → Advanced → "Show features for web developers").

### What I built in `App.js`

An app that fetches random advice and counts how many I've received.

- **`useState`** stores data that re-renders the UI when changed.
  ```js
  const [count, setCount] = useState(0);
  setCount((prev) => prev + 1); // update based on previous value
  ```
- **`fetch` + `async/await`** gets data from an API.
  ```js
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json(); // data.slip.advice
  ```
- **`useEffect`** runs code after render. An empty `[]` means "run once when the page loads".
  ```js
  useEffect(function () {
    getAdvice();
  }, []);
  ```
- **Events**: `<button onClick={getAdvice}>` (pass the function, don't call it).
- **Props**: `<Message count={count} />` → `props.count` inside `Message`.
- Note: in development, `<React.StrictMode>` runs effects twice, so the count may start at 2.

## 2026-12-18: Why React + Pure React (01-pure-react)

### Vanilla JS vs React

- **Vanilla JS is imperative.** You find DOM elements and update them by hand. As the app grows, the UI and the data easily get out of sync.
- **React is declarative.** You describe the UI as a function of state using components and JSX, and React updates the DOM whenever the state changes.
  ```js
  // Vanilla: update the DOM yourself
  document.querySelector(".count").textContent = count;
  // React: just render the state
  <p>{count}</p>
  ```

### Server-side vs front-end web

- **Server-side rendering:** the server builds the full HTML for every request (PHP, WordPress), and the browser just shows it.
- **Client-side (SPA):** the server sends almost-empty HTML plus a JS bundle. JS builds the UI in the browser and fetches data from APIs as JSON. A React app works this way by default.
- Frameworks like Next.js combine both approaches again.

### Setup

- VS Code + Node.js + Chrome. Chrome console on Mac: `⌘ + ⌥ + J`.
- Course plan: Create React App for tutorials/experiments, **Vite** for the final apps. One lowercase folder per app.
- `node_modules` stays local (root `.gitignore`). Commit `package.json` + `package-lock.json`; `npm install` rebuilds it.

### What I built in `01-pure-react/index.html`

A clock with no build tool: React 18 is loaded from `<script>` tags, and there's no JSX.

- **`React.createElement`** is what JSX compiles to.
  ```js
  React.createElement("header", null, `Hello React! It's ${time}`);
  ```
- **`setInterval(fn, ms)`** runs `fn` every `ms` milliseconds and returns an id; `clearInterval(id)` stops it.
- **`useEffect` cleanup**: the returned function runs when the component is removed, not right away.
  ```js
  React.useEffect(function () {
    const intervalId = setInterval(function () {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  ```
- Note: closing or reloading the tab stops all intervals. Cleanup matters when a component disappears but the page stays open. State is lost on unmount anyway, so keep lasting data outside the component (parent or `localStorage`), or save a timestamp.
