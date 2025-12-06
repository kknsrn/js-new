Forms & Validation — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: you should be comfortable with form state strategies, performance for large forms, async validation, accessibility concerns, and integrating schema-based validation. Interviewers may ask you to implement debounced validation or integrate with native browser APIs.

Theory Questions

1) What is a controlled form component?
Answer: Controlled components keep form input values in React state and update state on input events, making React the single source of truth.

2) When to use uncontrolled components or refs?
Answer: For simple one-off inputs or when integrating non-React libraries that require DOM access, uncontrolled components with refs can be simpler and slightly faster.

3) What libraries are commonly used for form management and validation?
Answer: Formik, React Hook Form (lightweight, performant), and Yup for schema validation.

Coding Questions

1) Implement a simple controlled input that validates that value length &gt;= 3 and shows an error.
Answer/Example:

function NameForm() {
  const [name, setName] = React.useState('');
  const error = name.length > 0 && name.length < 3 ? 'Too short' : null;
  return (
    <form>
      <input value={name} onChange={e => setName(e.target.value)} />
      {error && <div style={{color:'red'}}>{error}</div>}
    </form>
  );
}

2) Show how to use React Hook Form basic setup.
Answer/Example:

import { useForm } from 'react-hook-form';
function MyForm(){
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = data => console.log(data);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: true })} />
      {errors.name && <span>Required</span>}
      <button type="submit">Send</button>
    </form>
  );
}

3) How to debounce validation or expensive checks while typing?
Answer: Use debounce (lodash/debounce) or a custom hook to delay validation until user stops typing; or validate on blur instead of on every keystroke.

Tip: mention accessibility concerns for form labels, aria attributes, and keyboard navigation.