
import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ products, addToCart }) {
  return (
    <section className="products-section" id="products">
      <h2>Our Collections</h2>

      <p className="section-subtitle">
        Discover products picked just for you.
      </p>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            description={product.description}
            price={product.price}
            addToCart={(selectedSize) =>
             addToCart({ ...product, size: selectedSize })
            }
            category={product.category}
            rating={product.rating || 4}
            sizes={product.sizes || []}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
