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
