Advanced Patterns & Architecture — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect systems-level thinking for frontend architecture: component ownership, CI/CD, incremental migration strategies, and trade-offs for design systems. Be prepared to propose improvements for scalability and maintainability of a medium-sized application.

Theory Questions

1) What are render props and how do they compare to hooks and HOCs?
Answer: Render props is a pattern where a prop is a function that returns UI; it's similar to HOCs but more explicit. Hooks provide a composable way to reuse logic without wrapping components and are now preferred for new code.

2) What is component-driven architecture and how do you structure large React apps?
Answer: Component-driven architecture organizes apps around reusable components and UI primitives, with clear boundaries (atoms→molecules→organisms). Structure code by feature/domain, keep shared components in a design system, and isolate side effects.

3) What is micro-frontends and can React be used for it?
Answer: Micro-frontends split a large frontend into smaller independently deployable apps (teams own features). React can be used for each micro-frontend; pay attention to shared dependencies, styles isolation, and routing.

Coding / Design Questions

1) Show an example of a Compound Component pattern (e.g., Tabs with TabList and TabPanels).
Answer/Example: Compound components share internal state via context — parent manages active index and provides context to child components which then render accordingly.

2) How would you design a plugin system for a React app?
Answer: Provide well-defined extension points, use registries or dynamic imports, define plugin contracts (APIs/events) and sandbox styles/DOM access. Avoid global mutation; prefer passing handlers via context.

3) How to structure a large app for testability and maintainability?
Answer: Keep small focused components, separate presentational vs container logic, favor dependency injection for side effects, use feature folders, strict typing (TypeScript), and a shared UI library.

Tip: discuss trade-offs, code ownership, CI/CD, and incremental migration strategies in interviews.