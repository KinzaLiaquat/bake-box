
import ProductCard from "./ProductCard";

function ProductSection({
  products = [],
  cartIds = [],
  toggleCart,
  search,
  setSearch,
  loading,
}) {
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

      {/* Searching message */}
      {loading && <p>Searching...</p>}

      {/* Product count */}
      <p>
        Showing {products.length} products
      </p>

      <div className="cards">
        {products.length > 0 ? (
          products.map((product) => (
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
          !loading && <p>No products match "{search}"</p>
        )}
      </div>
    </section>
  );
}

export default ProductSection;
