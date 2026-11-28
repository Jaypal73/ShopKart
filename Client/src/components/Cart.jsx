
import "./Cart.css";

function Cart({
  cart,
  isCartOpen,
  setIsCartOpen,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  totalPrice,
  onPlaceOrder
}) {
  return (
    <>
      {isCartOpen && (
        <section className="cart-panel">

          {/* Cart Heading */}
          <div className="cart-heading">
            <h2>Your Shopping Cart</h2>

            <button
              className="close-cart"
              onClick={() => setIsCartOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Empty Cart */}
          {cart.length === 0 ? (
            <p>Your cart is empty. Add some products!</p>
          ) : (
            <>
              <div className="cart-items">

                {cart.map((item) => (
                  <div
                    className="cart-item"
                    key={item.cartItemKey}
                  >

                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    {/* Product Details */}
                    <div className="cart-item-details">

                      <h3>{item.name}</h3>

                      <p>
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>

                      {/* Selected Size */}
                      {item.size && (
                        <p>
                          Size: <strong>{item.size}</strong>
                        </p>
                      )}

                      {/* Quantity Controls */}
                      <div className="quantity-controls">

                        <button
                          onClick={() =>
                            decreaseQuantity(item.cartItemKey)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            increaseQuantity(item.cartItemKey)
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* Remove Button */}
                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeFromCart(item.cartItemKey)
                      }
                    >
                      Remove
                    </button>

                  </div>
                ))}

              </div>

              {/* Cart Total */}
              <div className="cart-total">

                <h3>
                  Total: ₹{totalPrice.toLocaleString("en-IN")}
                </h3>

                <button
                  className="checkout-btn"
                  onClick={onPlaceOrder}
                >
                  Proceed to Checkout
                </button>

              </div>
            </>
          )}

        </section>
      )}
    </>
  );
}

export default Cart;

