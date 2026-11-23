
import Badge from './Badge'

function ProductCard({ name, price, description, badgeText }) {
  return (
    <div className="card">
      <Badge text={badgeText} />

      <h3>{name}</h3>
      <p>{description}</p>
      <p className="price">Rs {price}</p>
    </div>
  )
}

export default ProductCard
