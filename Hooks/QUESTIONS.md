Hooks — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect deep questions on hooks rules, custom hooks design, stale closures, performance implications of effects, and when to prefer useReducer. You might be asked to refactor class-based logic into hooks or write a robust custom hook with cleanup and tests.

Overview: Hooks allow function components to have state and side effects. Core hooks: useState, useEffect, useContext, useReducer, useRef, useMemo, useCallback.

Theory Questions

1) Why were hooks introduced?
Answer: To reuse stateful logic across components without HOCs or render props, simplify code, and encourage function components.

2) What rules must hooks follow?
Answer: Only call hooks at the top level (no loops/conditions) and only from React function components or custom hooks.

3) When to use useReducer vs useState?
Answer: useReducer is useful for complex state with multiple sub-values or when the next state depends on previous in complex ways. useState is simpler for primitive or small state.

Coding Questions

1) Write a custom hook usePrevious to get the previous value of a prop/state.
Answer/Example:

import { useRef, useEffect } from 'react';
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}

2) Example using useReducer for a todo list.
Answer/Example:

function todosReducer(state, action) {
  switch (action.type) {
    case 'add': return [...state, { id: Date.now(), text: action.text }];
    case 'remove': return state.filter(t => t.id !== action.id);
    default: return state;
  }
}
function TodoApp() {
  const [todos, dispatch] = React.useReducer(todosReducer, []);
  return (/* UI that dispatches actions */ null);
}

3) Explain useCallback and when to use it.
Answer: useCallback memoizes callback identity between renders; useful when passing callbacks to memoized children to avoid unnecessary re-renders. Avoid overusing — measure when necessary.

Tip: bring up stale closures and how to avoid them (functional updates, refs), and custom hooks for reuse.