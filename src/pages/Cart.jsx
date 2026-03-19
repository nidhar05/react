import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>Your Cart</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Cart is empty</p>
      ) : (
        <>
          <div className="grid">
            {cart.map((item) => (
              <div className="card" key={item.id}>
                <img src={item.image} />

                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                {/* Quantity */}
                <div className="qty">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                {/* ✅ ITEM TOTAL */}
                <p className="item-total">
                  Item Total: ₹{item.price * item.qty}
                </p>

                {/* Remove */}
                <button
                  className="remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove 
                </button>
              </div>
            ))}
          </div>

          <h2 style={{ textAlign: "center" }}>
            Total: ₹{total}
          </h2>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              className="checkout"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
}