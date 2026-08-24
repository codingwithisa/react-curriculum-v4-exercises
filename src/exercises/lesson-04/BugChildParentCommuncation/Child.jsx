export default function Child({ onIncrement }) {
  return <button onClick={onIncrement}>Increment Counter</button>;
}

// Explanation:
// The parent passes a function to the child.
// The child calls that function when the button is clicked.
