Lifecycle — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: be prepared to map class lifecycles to hooks, explain common pitfalls with asynchronous effects, cancellation, and interaction with Suspense/Concurrent features. Interviewers may ask for small code fixes to buggy lifecycle usage.

Theory Questions

1) Describe the lifecycle phases of a React component (class components).
Answer: Mounting (constructor, componentWillMount [deprecated], render, componentDidMount), Updating (shouldComponentUpdate, render, componentDidUpdate), Unmounting (componentWillUnmount). Use hooks equivalents (useEffect) in function components.

2) How does useEffect map to lifecycle methods?
Answer: useEffect(() => { }, []) ≈ componentDidMount; useEffect(() => {...}, [dep]) ≈ componentDidUpdate for specific deps; cleanup function from effect ≈ componentWillUnmount.

3) Why avoid heavy work in render?
Answer: Render should be pure and fast. Heavy work blocks UI and may run many times; do it in effects or memoize results.

Coding Questions

1) Show an example of using useEffect to fetch data on mount and cancel on unmount.
Answer/Example:

import React, { useEffect, useState } from 'react';
function DataFetcher({ url }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(url)
      .then(r => r.json())
      .then(d => { if (!cancelled) setData(d); });
    return () => { cancelled = true; };
  }, [url]);
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

2) Explain why componentWillMount is unsafe and what to use instead.
Answer: componentWillMount can run multiple times in future concurrent rendering; side effects should be in componentDidMount or useEffect.

3) How to optimize expensive calculations that depend on props?
Answer: Use useMemo to memoize derived values based on dependencies.