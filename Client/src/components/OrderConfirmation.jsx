import { useNavigate } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation({ order }) {
  const navigate = useNavigate();

  if (!order) {
    return <h2>Order details not found!</h2>;
  }

  return (
    <div className="order-confirmation">
      <h1>Order Placed<br></br>Successfully!</h1>

      <p>Thank you for shopping with ShopKart.</p>

      <h3>Order ID: {order._id}</h3>

      <h3>
        Total Amount: ₹
        {order.totalPrice.toLocaleString("en-IN")}
      </h3>

      <h3>Status: {order.status}</h3>

      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderConfirmation;