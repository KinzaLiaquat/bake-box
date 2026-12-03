
function SpecialDessertCard({ name, price, available, rating }) {
  return (
    <div className="card">
      <h3>{name}</h3>

      <p>Price: Rs {price}</p>

      <p>Rating: {"★".repeat(rating)}</p>

      {available ? (
        <button>Add to box</button>
      ) : (
        <p>Currently unavailable</p>
      )}
    </div>
  )
}

export default SpecialDessertCard
