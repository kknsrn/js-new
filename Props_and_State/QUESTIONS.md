Props and State — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect to discuss state design across components, patterns for lifting state, prop validation, and debugging state-related bugs. You may be asked to refactor stateful logic into hooks or reducers.

Theory Questions

1) What is the difference between props and state?
Answer: Props are read-only values passed from parent to child. State is internal component data that can change over time and causes re-renders.

2) Can props be changed inside a child?
Answer: No — props are immutable within the child. To change parent state, child calls a callback prop provided by parent.

3) How does setState behave? Is it synchronous?
Answer: In class components, setState is asynchronous and may batch updates; React schedules updates. In functional components, useState setter schedules updates and updates are applied on next render.

Coding Questions

1) Implement a parent that holds state and passes an updater to a child to increment a counter.
Answer/Example:

function Parent() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <Child onInc={() => setCount(c => c + 1)} count={count} />
    </div>
  );
}
function Child({ onInc, count }) {
  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={onInc}>Inc</button>
    </div>
  );
}

2) Explain lifting state up with a small example (two inputs that show combined result).
Answer: Move the shared state to the nearest common ancestor and pass values + setters down as props. This ensures both children can read/update the same state.

3) What problems arise when setting state based on previous state? How to avoid them?
Answer: Using stale closures can lead to wrong values if you read state directly; use functional updater form setCount(c => c + 1) to avoid it.