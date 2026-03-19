import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find((p) => p.id == id);

  const [msg, setMsg] = useState("");

  if (!product) return <h2>Product not found</h2>;

  const handleClick = () => {
    setMsg("Product added to cart successfully!!!");
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} width="200" />
      <p>Price: ₹{product.price}</p>
      <button onClick={handleClick}>Add to Cart</button>
      {msg && <p style={{color: "green"}}>{msg}</p>}
    </div>
  );
}