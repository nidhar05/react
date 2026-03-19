import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Checkout() {
    const { cart, setCart } = useContext(CartContext);
    const { placeOrder } = useContext(OrderContext);

    const navigate = useNavigate();
    const location = useLocation();

    // ✅ For Buy Now
    const singleProduct = location.state?.product;

    // ✅ Decide items
    const items = singleProduct
        ? [{ ...singleProduct, qty: 1 }]
        : cart;

    // ✅ Total
    const total = items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    // States
    const [method, setMethod] = useState("COD");
    const [cardNumber, setCardNumber] = useState("");
    const [cvv, setCvv] = useState("");
    const [upi, setUpi] = useState("");
    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(false);

    // 📅 Delivery date
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const handlePayment = () => {
        setMsg("");
        setLoading(true);

        // ❌ UPI validation
        if (method === "UPI") {
            if (!upi) {
                setMsg("❌ Please enter UPI ID");
                setLoading(false);   // stop loading
                return;              // 🚨 STOP EXECUTION
            }
        }

        // ❌ Card validation
        if (method === "Card") {
            if (!cardNumber || !cvv) {
                setMsg("❌ Please enter card details");
                setLoading(false);   // stop loading
                return;              // 🚨 STOP EXECUTION
            }
        }

        // ✅ Continue payment
        setTimeout(() => {
            try {
                placeOrder(items, total);

                if (setCart) setCart([]);

                setMsg("Payment Successful! Order Placed");
                setLoading(false);

                setTimeout(() => navigate("/orders"), 1500);

            } catch (err) {
                console.error(err);
                setMsg("Payment failed");
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div>
            <Navbar />

            <h2 style={{ textAlign: "center" }}>Checkout</h2>

            <div className="checkout-container">
                <div className="checkout-box">
                    <h3>Total Amount: ₹{total}</h3>

                    <p className="delivery">
                        Delivery by: {deliveryDate.toDateString()}
                    </p>

                    <select
                        value={method}
                        onChange={(e) => {
                            setMethod(e.target.value);
                            setLoading(false);
                            setMsg("");
                        }}
                    >
                        <option value="COD">Cash on Delivery</option>
                        <option value="UPI">UPI</option>
                        <option value="Card">Card Payment</option>
                    </select>

                    {method === "UPI" && (
                        <input
                            placeholder="Enter UPI ID"
                            value={upi}
                            onChange={(e) => setUpi(e.target.value)}
                        />
                    )}

                    {method === "Card" && (
                        <>
                            <input
                                placeholder="Card Number"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                            />

                            <input
                                placeholder="CVV"
                                value={cvv}
                                onChange={(e) => setCvv(e.target.value)}
                            />
                        </>
                    )}

                    <br />

                    <button onClick={handlePayment} disabled={loading}>
                        {loading ? "Processing..." : "Pay & Place Order"}
                    </button>

                    {msg && <p className="msg">{msg}</p>}
                </div>
            </div>
        </div >
    );
}