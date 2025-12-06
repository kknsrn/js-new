Performance Optimization — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect profiling conversations (how you found a bott), strategies to reduce re-renders, memoization trade-offs, and bundle optimization. You may be asked to read a small component and point out performance issues.

Theory Questions

1) What are common causes of slow React apps?
Answer: Unnecessary re-renders, large lists without virtualization, expensive computations during render, heavy bundle size, and blocking synchronous code.

2) What tools help you profile React performance?
Answer: React DevTools Profiler, browser devtools performance tab, Lighthouse.

3) What is code-splitting and how does it help?
Answer: Code-splitting loads parts of the app on demand (dynamic import) reducing initial bundle size, faster loads, and perceivable performance.

Coding Questions

1) How to prevent a child from re-rendering when parent changes unrelated props?
Answer: Use React.memo on the child, ensure props identities are stable (useCallback/useMemo for functions/objects).

2) Example: virtualize a long list.
Answer: Use libraries like react-window or react-virtualized to only render visible items.

3) How to lazy-load a route component?
Answer/Example:

const LazyPage = React.lazy(() => import('./Page'));
// inside a component:
// <Suspense fallback={<div>Loading...</div>}><LazyPage /></Suspense>

Tip: mention trade-offs (suspense boundaries, SEO considerations) and ways to measure impact.