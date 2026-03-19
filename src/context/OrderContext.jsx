import { createContext, useState } from "react";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const placeOrder = (items, total) => {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const newOrder = {
      id: Date.now(),
      items,
      total,
      date: new Date().toLocaleDateString(),
      delivery: deliveryDate.toDateString(),
      status: "Processing"
    };

    const updatedOrders = [...orders, newOrder];

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  const cancelOrder = (id) => {
    const updatedOrders = orders.map((order) =>
      order.id === id
        ? { ...order, status: "Cancelled" }
        : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <OrderContext.Provider
      value={{ orders, placeOrder, cancelOrder }}
    >
      {children}
    </OrderContext.Provider>
  );
}