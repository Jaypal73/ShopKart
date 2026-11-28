
import "./App.css";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import { useState, useEffect } from "react";
import ProductList from "./components/productList";
import AuthModal from "./components/AuthModal";
import Profile from "./components/profile";
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import MyOrder from "./components/MyOrder.jsx";
import OrderConfirmation from "./components/OrderConfirmation";
function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const navigate = useNavigate();
  const [lastOrder, setLastOrder] = useState(() => {
  const savedOrder = localStorage.getItem("lastOrder");
    return savedOrder ? JSON.parse(savedOrder) : null;
  });
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        console.log("Response status:", response.status);
        return response.json();
      })
      .then((data) => {
        console.log("Backend products:", data);
        setProducts(data);
      })
      .catch((error) => console.error("Fetch Error:", error));
    }, []); 


  
    useEffect(() => {
      localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);



  function addToCart(product) {
    setCart((previousCart) => {
      const cartItemKey = `${product.id}-${product.size || "no-size"}`;

      const existingProduct = previousCart.find(
        (item) => item.cartItemKey === cartItemKey
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.cartItemKey === cartItemKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          cartItemKey,
          quantity: 1
        }
      ];
    });
  }


  
  function increaseQuantity(cartItemKey) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.cartItemKey === cartItemKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(cartItemKey) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.cartItemKey === cartItemKey
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(cartItemKey) {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.cartItemKey !== cartItemKey
      )
    );
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }


  async function handlePlaceOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before placing an order.");
      setIsAuthOpen(true);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          products: cart.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            size: item.size
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order placement failed");
      }

      setLastOrder(data.order);
      localStorage.setItem("lastOrder", JSON.stringify(data.order));
      setCart([]);
      setIsCartOpen(false);

      navigate("/order-confirmation");

    } catch (error) {
      alert(error.message);
    }
  }


  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((product) =>
    (product.name || "").toLowerCase().includes(search.toLowerCase())
  );

  function handleProductAdded(newProduct) {
    setProducts((previousProducts) => [
      ...previousProducts,
      newProduct
    ]);
  }

  return (
    <div className="app">
      <Navbar
        cartCount={totalItems}
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onProfileClick={() => navigate("/profile")}
        onCartClick={() => setIsCartOpen(true)} 
        search={search}
        setSearch={setSearch}
      />

     <Cart
      cart={cart}
      isCartOpen={isCartOpen}
      setIsCartOpen={setIsCartOpen}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      removeFromCart={removeFromCart}
      totalPrice={totalPrice}
      onPlaceOrder={handlePlaceOrder}
     />


      <Routes>
        <Route
          path="/"
          element={
            <>
              {
                <section className="hero" id="home">
                  <div className="hero-content">
                    <p className="tagline">
                      YOUR EVERYDAY SHOPPING DESTINATION
                    </p>

                    <h1>Find Your Next Favourite Thing.</h1>

                    <p>
                      Discover great products at prices you'll love.
                      Simple shopping starts here.
                    </p>

                    <a href="#products" className="shop-btn">
                      Explore Products →
                    </a>
                  </div>
                </section>
              }

              {
                <ProductList
                  products={filteredProducts}
                  addToCart={addToCart}
                />
              }

              {
                <section className="about-section" id="about">
                  <h2>About ShopKart</h2>
                  <p>
                    ShopKart is your simple destination for everyday shopping.
                    Explore our collection and find something you love.
                  </p>
                </section>
              }

              {
                <footer className="footer">
                  <p>© 2026 ShopKart. Built with React.</p>
                </footer>
              }
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <Profile onClose={() => navigate("/")} />
          }
        />


        <Route
          path="/my-orders"
          element={<MyOrder />}
        />

        <Route
          path="/order-confirmation"
          element={<OrderConfirmation order={lastOrder} />}
        />
      </Routes>



      {isAuthOpen && (
        <AuthModal
          onClose={() => setIsAuthOpen(false)}
          onAuthSuccess={(data) => {
            setUser(data.user);

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
          }}
        />
      )}
      {isProfileOpen && (
        <Profile
          onClose={() => setIsProfileOpen(false)}
        />
      )}
  </div>
  );
}

export default App;
