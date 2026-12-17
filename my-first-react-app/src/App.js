import { useEffect, useState } from "react";

export default function App() {
  const [advice, setAdvice] = useState("");
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    if (!(data && data.slip && data.slip.advice)) {
      console.error("Failed to fetch advice");
      return;
    }
    setAdvice((prevAdvice) => data.slip.advice);
    setCount((prevCount) => prevCount + 1);
  }

  useEffect(function () {
    // This will run once when the page loads, and will fetch the first piece of advice
    getAdvice();
  }, []);

  return (
    <div>
      <h1>Today's Advice</h1>
      <p>{advice}</p>
      <Message count={count} />
      <br />
      <button onClick={getAdvice}>Get advice</button>
    </div>
  );
}

function Message(props) {
  return (
    <small>
      You have gotton <strong>{props.count}</strong> pieces of advice today!
    </small>
  );
}
