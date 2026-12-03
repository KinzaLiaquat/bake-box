
import { specialDesserts } from '../../data/specialDesserts.js'
import SpecialDessertCard from './SpecialDessertCard'

function SpecialDessertSection() {
  let totalPrice = 0

  for (let i = 0; i < specialDesserts.length; i++) {
    totalPrice += specialDesserts[i].price
  }

  return (
    <section className="product-section">
      <h2>Our Special Desserts</h2>

      <p>Total menu value: Rs {totalPrice}</p>

      {specialDesserts.length === 0 ? (
        <p>No special desserts available.</p>
      ) : (
        <div className="cards">
          {specialDesserts.map((dessert) => (
            <SpecialDessertCard
              key={dessert.id}
              name={dessert.name}
              price={dessert.price}
              available={dessert.available}
              rating={dessert.rating}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default SpecialDessertSection
