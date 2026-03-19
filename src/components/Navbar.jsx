import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Navbar({ setSearch }) {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="nav">
      <nav className="navbar">
        <h2 className="logo">ShopSphere</h2>

        {user && (
          <input
            className="search"
            placeholder="Search Products..."
            onChange={(e) => setSearch(e.target.value)}
          />
        )}

        <div className="right">
          {!user && (
            <>
              <Link to="/login">
                <button className="home">Login</button>
              </Link>

              <Link to="/signup">
                <button className="home">Signup</button>
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to="/">
                <button className="home">Home</button>
              </Link>

              <Link to="/cart">
                <button className="cart">
                  Cart ({cart.length})
                </button>
              </Link>

              <Link to="/orders">
                <button className="home">Orders</button>
              </Link>

              <button className="logout" onClick={logout}>
                {user} | Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}