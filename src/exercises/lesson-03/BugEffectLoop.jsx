//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, []); // Add an empty dependency array to run the effect only once

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// The effect was running every time the component rendered.
// The empty array makes it run only once when the component loads.
