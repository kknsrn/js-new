TypeScript with React — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: interviewers will expect pragmatic TypeScript use in React: typing patterns for components, discriminated unions for reducers, typing third-party libraries, and migration strategies. Be ready to show examples that trade off strictness for developer ergonomics.

Theory Questions

1) What benefits does TypeScript bring to React projects?
Answer: Static typing, better editor tooling (autocomplete, refactor), earlier error detection, clearer contracts for components and props, and safer refactors.

2) What's the difference between React.FC and a plain function component type? Any pitfalls?
Answer: React.FC provides implicit children prop and return type, but it can hide prop inference and defaultProps issues. Many prefer plain function signatures like function MyComp(props: Props) : JSX.Element.

3) How to type refs and forwardRef?
Answer: Use React.Ref<T> or React.RefObject<T>. For forwardRef, use React.forwardRef<HTMLButtonElement, Props>((props, ref) => ...).

Coding Questions

1) Type a simple Button component receiving onClick and label.
Answer/Example:

type ButtonProps = {
  label: string;
  onClick?: () => void;
};
function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}

2) How to type a generic list component that accepts items of generic type T and a render function?
Answer/Example:

type ListProps<T> = { items: T[]; renderItem: (item: T) => React.ReactNode };
function List<T>({ items, renderItem }: ListProps<T>) {
  return <>{items.map((it, i) => <div key={i}>{renderItem(it)}</div>)}</>;
}

3) How to ensure exhaustive checks in reducers with TypeScript?
Answer: Use discriminated unions for action types and add a never fallback in switch to get compile-time errors when cases are missing.

Tip: mention tsconfig strict mode, React types package, and incremental typing strategies.