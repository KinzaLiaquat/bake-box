
import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductSection({ products = [], cartIds = [], toggleCart }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="product-section">
      <h2>Fresh from the oven</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Showing x of y */}
      <p>
        Showing {filteredProducts.length} of {products.length} products
      </p>

      <div className="cards">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              inStock={product.inStock}
              left={product.left}
              isInCart={cartIds.includes(product.id)}
              onToggleCart={() => toggleCart(product.id)}
            />
          ))
        ) : (
          <p>No products match</p>
        )}
      </div>
    </section>
  );
}

export default ProductSection;
