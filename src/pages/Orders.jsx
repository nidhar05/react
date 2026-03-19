import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import Navbar from "../components/Navbar";

export default function Orders() {
  const { orders, cancelOrder } = useContext(OrderContext);

  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>Your Orders</h2>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No orders yet
        </p>
      ) : (
        <div className="grid">
          {orders.map((order) => (
            <div className="card" key={order.id}>
              <h3>Order ID: {order.id}</h3>

              {/* Items */}
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} - ₹{item.price} × {item.qty}
                </p>
              ))}

              <p><b>Total:</b> ₹{order.total}</p>
              <p><b>Delivery:</b> {order.delivery}</p>

              {/* Status */}
              <p
                style={{
                  color:
                    order.status === "Cancelled"
                      ? "red"
                      : "orange",
                  fontWeight: "bold"
                }}
              >
                Status: {order.status}
              </p>

              <button
                className="cancel-btn"
                onClick={() => {
                  if (
                    window.confirm("Cancel this order?")
                  ) {
                    cancelOrder(order.id);
                  }
                }}
                disabled={order.status === "Cancelled"}
              >
                {order.status === "Cancelled"
                  ? "Cancelled"
                  : "Cancel Order"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}