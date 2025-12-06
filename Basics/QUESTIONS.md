Basics — React Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: focus on intermediate topics and practical trade-offs. Expect to explain core concepts clearly, mention modern best practices (hooks, functional components), and write short, correct snippets. Interviewers will ask about performance implications and how you choose approaches in real projects.

Overview: core concepts, purpose, and common interview prompts useful for mid-level engineers.

Theory Questions

1) What is React? Explain its main purpose.
Answer: React is a JavaScript library for building composable user interfaces, primarily for web apps. It focuses on rendering UI based on state and props and uses a virtual DOM for efficient updates.

2) What is the Virtual DOM and why does React use it?
Answer: The Virtual DOM is an in-memory representation of the UI. React diffs the virtual DOM trees to compute minimal changes and then patches the real DOM for performance.

3) What are components in React?
Answer: Components are reusable UI units. They can be function components or class components (legacy), accept props, manage state, and render JSX.

Coding Questions

1) Create a simple functional component that renders "Hello, {name}" and default name to "World".
Answer/Example:

function Greeting({ name = "World" }) {
  return <div>Hello, {name}</div>;
}

2) How to conditionally render content in React?
Answer/Example:

function UserStatus({ isOnline }) {
  return <div>{isOnline ? 'Online' : 'Offline'}</div>;
}

3) Explain how to pass data from parent to child and give a short code sample.
Answer/Example:

function Parent() {
  const value = 'hello';
  return <Child message={value} />;
}
function Child({ message }) {
  return <div>{message}</div>;
}

Notes & tips: bring examples, explain trade-offs, and mention modern patterns (hooks, functional components) in answers.