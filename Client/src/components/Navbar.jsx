
import Search from "./Search";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ cartCount, user, onLoginClick, onLogout, onProfileClick, onCartClick, search, setSearch }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logoFirst">Shop</span>
        <span className="logoSecond">Kart</span>
      </div>

      <Search search={search} setSearch={setSearch} />

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#">Trending</a>
        <a href="#">Support Us</a>

        <button onClick={onCartClick}>
          Cart ({cartCount}) 🛒
        </button>

        {user ? (
          <>
          <Link to="/my-orders">My Orders</Link>

          <button onClick={onProfileClick}>
            <span className="material-symbols-outlined">
              account_circle
            </span>
          </button>


            <button onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <button onClick={onLoginClick}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

