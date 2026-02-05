import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1 style={{ color: "red" }}>❌ 404 - Page Not Found</h1>
      <p>The page you are trying to access does not exist.</p>

      <Link to="/">⬅ Go Back to Home</Link>
    </div>
  );
}
