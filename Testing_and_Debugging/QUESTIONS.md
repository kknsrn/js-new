Testing & Debugging — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: be ready to discuss testing strategy across unit/integration/e2e, how to mock side effects, testing hooks and custom hooks, and diagnosing flaky tests. You may be asked to write a small test and explain why it’s resilient.

Theory Questions

1) What testing levels exist for React apps?
Answer: Unit tests (components, utils), integration tests (component interactions), end-to-end tests (full app flows). Libraries: Jest, React Testing Library, Cypress, Playwright.

2) Why prefer React Testing Library over Enzyme for testing components?
Answer: RTL encourages testing behavior over implementation details, leads to more robust tests and better alignment with accessibility.

3) How to mock API calls in tests?
Answer: Use jest.mock to mock modules, or use msw (Mock Service Worker) to mock network calls at the network layer, or jest.fetchMock.

Coding Questions

1) Write a simple test that checks a button click updates text using React Testing Library.
Answer/Example:

// render component, fireEvent.click(button), expect(screen.getByText('...')).toBeInTheDocument()

2) How to debug a failing test showing "not wrapped in act"?
Answer: Wrap state-updating code with act or ensure async updates are awaited (use waitFor in RTL) so React can flush effects.

3) How to test asynchronous effects that call fetch?
Answer: Mock fetch/axios and resolve with test data or use msw to intercept network requests and assert UI updates.

Tip: mention best practices for fixtures, keeping tests fast, and isolating flaky tests.