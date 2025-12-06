Routing & Navigation — Interview Questions (Tailored for ~4 years experience)

Note for 4-year candidates: expect to discuss nested routing, route-driven code-splitting, route protection patterns, and server/SEO implications of client-side routing. You may be asked to design a routing structure for a feature-rich application.

Theory Questions

1) How do you implement client-side routing in React?
Answer: Use a routing library like React Router. It maps URLs to components and manages navigation without full page reloads.

2) Explain difference between BrowserRouter and HashRouter.
Answer: BrowserRouter uses HTML5 history API for clean URLs; HashRouter uses the URL hash (/#/path) which can be simpler for static hosting without server config.

3) How to pass params and read them inside components?
Answer: Define path with params like /user/:id and use hooks like useParams() from react-router to read them.

Coding Questions

1) Example: Define routes for Home, About, and User (with id param) using react-router v6.
Answer/Example:

import { BrowserRouter, Routes, Route } from 'react-router-dom';
// <BrowserRouter>
//  <Routes>
//    <Route path="/" element={<Home/>} />
//    <Route path="/about" element={<About/>} />
//    <Route path="/user/:id" element={<User/>} />
//  </Routes>
// </BrowserRouter>

2) How to do programmatic navigation in a component?
Answer: useNavigate hook in react-router v6: const navigate = useNavigate(); navigate('/path');

3) How to protect a route (require auth)?
Answer: Create a wrapper component that checks auth state and either renders child or redirects to login. Example: <Route element={<RequireAuth/>}>protected routes</Route>.

Tip: mention nested routes and route-based code-splitting as interview talking points.