import { useParams } from "react-router-dom";

export default function Product() {
  const { id } = useParams();

  return (
    <div>
      <h1>🛒 Product Page</h1>
      <h2>Product ID: {id}</h2>
      <p>This page is dynamic. It changes based on URL.</p>
    </div>
  );
}
