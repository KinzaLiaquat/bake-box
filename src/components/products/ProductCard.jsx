import Badge from "./Badge";

function ProductCard({
  name,
  price,
  inStock,
  left,
  isInCart,
  onToggleCart,
}) {
  return (
    <div className="card">
      <h3>{name}</h3>

      <p className="price">Rs {price}</p>

      {!inStock ? (
        <Badge text="Sold out" />
      ) : left <= 2 ? (
        <Badge text={`Only ${left} left`} />
      ) : null}

      <button
        onClick={onToggleCart}
        disabled={!inStock}
      >
        {isInCart ? "Remove" : "Add"}
      </button>
    </div>
  );
}

export default ProductCard;


