

import "./ProductCard.css";

import { useState } from "react";
import { createPortal } from "react-dom";

function ProductCard({
  image,
  name,
  description,
  price,
  category,
  rating = 4,
  sizes = [],
  addToCart
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={image} alt={name} />
      </div>

      <div className="product-info">

        <h3>{name}</h3>

        {/* Star Rating */}
        <div className="product-rating">
          {"★".repeat(Math.min(5, Math.max(0, Math.round(rating))))}
          {"☆".repeat(5 - Math.min(5, Math.max(0, Math.round(rating))))}
          <span>{rating}/5</span>
        </div>

        <p className="product-description">
          {description}
        </p>

        <div className="product-bottom">

          <h4 className="product-price">
            ₹{price}
          </h4>

        </div>

        <button
          className="details-btn"
          onClick={() => setShowDetails(true)}
        >
          Show Details
        </button>

        {/* <button
          className="add-cart-btn"
          onClick={() => {
            if (sizes.length > 0 && !selectedSize) {
              alert("Please select a size first!");
              return;
            }

            addToCart(selectedSize || null);
            setSelectedSize("");
          }}
        >
          Add to Cart
        </button> */}

      </div>

      {/* Product Details Popup */}
     {showDetails &&createPortal(
      <div className="details-overlay">
        <div className="details-modal">

          <button
            className="close-details"
            onClick={() => setShowDetails(false)}
          >
            ×
          </button>

          <div className="details-layout">

            {/* Left Side: Image */}
            <div className="details-image">
              <img src={image} alt={name} />
            </div>

            {/* Right Side: Product Information */}
            <div className="details-content">

              <h2>{name}</h2>

              <h3>₹{price}</h3>

              <p>⭐ {rating}/5</p>

              <p>Category: {category || "General"}</p>

              <p>{description}</p>

              <h4>Available Sizes</h4>

              {sizes.length > 0 ? (
                <div className="available-sizes">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      className={
                        selectedSize === size
                          ? "size-btn selected"
                          : "size-btn"
                      }
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              ) : (
                <p>Size not applicable</p>
              )}

              <button
                className="add-cart-btn"
                onClick={() => {
                  if (sizes.length > 0 && !selectedSize) {
                    alert("Please select a size first!");
                    return;
                  }

                  addToCart(selectedSize || null);
                  setShowDetails(false);
                  setSelectedSize("");
                }}
              >
                Add to Cart
              </button>

            </div>

          </div>
        </div>
      </div>,
    document.body
  )}

    </div>
  );
}

export default ProductCard;
