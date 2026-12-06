
import { useState } from 'react';

const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 }
];

const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {

  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  let total = 0;

  for (const size of sizes) {
    if (size.id === sizeId) {
      total = size.price;
    }
  }

  if (withMessage) {
    total += 150;
  }

  if (withCandles) {
    total += 100;
  }

  return (
    <div className="card">

      <h2>Build Your Own Cake 🎂</h2>

      <h3>Choose Size</h3>

      {sizes.map((size) => (
        <button
          key={size.id}
          className={sizeId === size.id ? "chip on" : "chip"}
          onClick={() => setSizeId(size.id)}
        >
          {size.label}
        </button>
      ))}

      <h3>Choose Flavour</h3>

      {flavours.map((item) => (
        <button
          key={item}
          className={flavour === item ? "chip on" : "chip"}
          onClick={() => setFlavour(item)}
        >
          {item}
        </button>
      ))}

      <h3>Extras</h3>

      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage ? "✓" : "+"} Message on cake (+Rs 150)
      </button>

      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles ? "✓" : "+"} Candles (+Rs 100)
      </button>

      <h3>Total: Rs {total}</h3>

      <p>
        {flavour} cake, {sizes.find((s) => s.id === sizeId).label}.
      </p>

    </div>
  );
}

export default CakeBuilder;
