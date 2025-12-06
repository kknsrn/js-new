Context API & Redux — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect architecture-level questions about state management choices, normalization, performance when using Context or Redux, middleware patterns, and testing strategies. You may be asked to design state shape and selectors for a medium-sized feature.

Theory Questions

1) What is React Context and when should you use it?
Answer: Context provides a way to pass data through the component tree without prop drilling. Use it for global-ish data like theme, locale, or auth. Avoid overusing it for frequently changing data that may cause widespread re-renders.

2) When should you use Redux vs Context + useReducer?
Answer: Redux offers a mature ecosystem (middleware, devtools, time travel), clear structure for large apps, and predictable state updates. Context + useReducer works for medium/simple cases without Redux's boilerplate.

3) What are common performance pitfalls with Context/Redux?
Answer: Updating context value frequently causes all consumers to re-render. In Redux, mapStateToProps/selectors should be optimized and select only required slices; use memoization and connect or selectors like reselect.

Coding Questions

1) Create a simple ThemeContext and show how to consume it.
Answer/Example:

const ThemeContext = React.createContext('light');
function ThemedButton() {
  const theme = React.useContext(ThemeContext);
  return <button className={theme}>Button</button>;
}

2) Show a minimal Redux store setup (actions + reducer) and how to dispatch from a component (using hooks).
Answer/Example:

// reducer
function counter(state = 0, action) {
  switch (action.type) {
    case 'inc': return state + 1;
    case 'dec': return state - 1;
    default: return state;
  }
}
// in component (with react-redux hooks):
// const count = useSelector(s => s.counter); const dispatch = useDispatch();
// dispatch({ type: 'inc' });

3) How to avoid unnecessary re-renders when using Context?
Answer: Split context into multiple contexts for independent data, memoize context value with useMemo, or keep frequently changing state in local component state instead of context.

Tip: mention middleware (thunk, saga), immutability, and normalizing state shapes as advanced talking points.