
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyOrder.css";

function MyOrder() {
  const [orders, setOrders] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setIsLoggedIn(false);
          setLoading(false);
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(data.orders);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  if (loading) {
    return <h2>Loading your orders...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!isLoggedIn) {
    return (
      <div className="login-required-page">
        <div className="login-required-card">
          <div className="login-required-icon">🔒</div>

          <h2>Login Required</h2>

          <p>
            Please login to your account to view your
            order history and track your purchases.
          </p>

          <button onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="my-orders">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <h3>Order ID: {order._id}</h3>

            <p>
              Date: {new Date(order.createdAt).toLocaleDateString("en-IN")}
            </p>

            {order.products.map((product) => (
              <div key={product._id} className="ordered-product">
                <h4>{product.name}</h4>
                <p>Price: ₹{product.price.toLocaleString("en-IN")}</p>
                <p>Quantity: {product.quantity}</p>
                {product.size && <p>Size: {product.size}</p>}
              </div>
            ))}

            <h3>
              Total: ₹{order.totalPrice.toLocaleString("en-IN")}
            </h3>

            <p>
              Status: <strong>{order.status}</strong>
            </p>
          </div>
        ))
      )}
    </section>
  );
}

export default MyOrder;
