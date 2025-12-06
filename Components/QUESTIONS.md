Components — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: interviewers expect practical experience with component design, reusability, performance, and testing. Be ready to explain trade-offs between patterns (HOC vs render props vs hooks) and show small implementations.

Theory Questions

1) What are the differences between function and class components?
Answer: Function components are plain JS functions returning JSX. With hooks they can manage state/effects. Class components use ES6 classes, lifecycle methods, and this.state/this.setState. New code prefers functions + hooks.

2) What are controlled vs uncontrolled components?
Answer: Controlled components have their value driven by React state; uncontrolled components rely on DOM refs to read values.

3) What is component composition? How is it different from inheritance?
Answer: Composition builds UIs by nesting components and passing props/children. React favors composition over inheritance.

Coding Questions

1) Write a simple Counter using a function component and hooks.
Answer/Example:

import React, { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}

2) Implement a Higher-Order Component (HOC) that provides a "loading" flag.
Answer/Example:

function withLoading(Component) {
  return function WithLoading({ isLoading, ...props }) {
    if (isLoading) return <div>Loading...</div>;
    return <Component {...props} />;
  };
}

3) How would you memoize a component to avoid unnecessary re-renders?
Answer: Use React.memo for functional components and shouldComponentUpdate/PureComponent for class components. Also memoize callbacks with useCallback and memoize derived data with useMemo.

Edge cases: discuss prop identity (functions/objects) and referential equality when explaining memoization.