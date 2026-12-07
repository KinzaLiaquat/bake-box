import ProductCard from "./ProductCard";

function ProductSection({ products, cartIds, toggleCart }) {
  return (
    <section className="product-section">
      <h2>Fresh from the oven</h2>

      <div className="cards">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
            isInCart={cartIds.includes(product.id)}
            onToggleCart={() => toggleCart(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;

