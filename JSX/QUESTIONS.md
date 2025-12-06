JSX — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: be prepared to discuss JSX edge cases, compiling/transpilation, and how to structure large templates for readability and performance. You may be asked to reason about keys, reconciliation, and efficient list rendering at scale.

Short overview: JSX is a syntax extension mixing JavaScript and XML-like markup. It compiles to React.createElement calls.

Theory Questions

1) What is JSX and why is it used?
Answer: JSX lets you write HTML-like markup inside JavaScript. It improves readability and maps closely to the component structure. Under the hood it becomes React.createElement(...) calls.

2) Can browsers read JSX directly?
Answer: No — JSX must be compiled (Babel, TypeScript) to plain JS.

3) Explain differences between JSX and HTML (className, htmlFor, style object).
Answer: JSX uses camelCase for event handlers, className instead of class, htmlFor instead of for, and style receives an object (e.g., {{ backgroundColor: 'red' }}).

Coding Questions

1) Convert the following HTML into JSX: <div class="box"><p>Hi</p></div>
Answer: <div className="box"><p>Hi</p></div>

2) How to render a list in JSX? Provide an example using map and keys.
Answer/Example:

function Numbers({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.value}</li>
      ))}
    </ul>
  );
}

3) How to embed JavaScript expressions in JSX?
Answer: Use curly braces: <div>{count + 1}</div>. Avoid statements like if — use ternary or extract logic above return.

Tip: Emphasize keys for lists, not using array index unless safe, and showing small code examples during interviews.