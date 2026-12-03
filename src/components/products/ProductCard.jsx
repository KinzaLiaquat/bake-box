
function ProductCard({ name, price, inStock, left }) {
  return (
    <div className="card">
      <h3>{name}</h3>

      <p className="price">Rs {price}</p>

      {!inStock && (
        <span className="sold-out">Sold out</span>
      )}

      {inStock && left < 5 && (
        <p className="low-stock">Only {left} left!</p>
      )}

      {inStock ? (
        <button>Add to box</button>
      ) : (
        <button disabled>Unavailable</button>
      )}
    </div>
  )
}

export default ProductCard

