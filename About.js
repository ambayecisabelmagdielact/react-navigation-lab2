import { useState } from "react";

function About() {
  const [count, setCount] = useState(0);

  return (
    <div className="container mt-4">
      <h2>About Page</h2>
      <p>This is the About Page content.</p>
      <p>Counter: {count}</p>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

export default About;
