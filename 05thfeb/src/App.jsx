import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Product from "./pages/product";
import NotFound from "./pages/not found";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>React Routing App</h2>

      {/* Navigation */}
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/about" style={{ marginRight: "15px" }}>About</Link>
        <Link to="/product/101" style={{ marginRight: "15px" }}>Product 101</Link>
        <Link to="/product/500">Product 500</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Dynamic Route */}
        <Route path="/product/:id" element={<Product />} />

        {/* Page Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
