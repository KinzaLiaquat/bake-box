
import { useState } from 'react';
import Badge from './Badge';

function ProductCard({ name, price, inStock, left, description }) {

  // Quantity state
  const [qty, setQty] = useState(1);

  // Sold out state
  const [soldOut, setSoldOut] = useState(!inStock);

  // Details state
  const [showDetails, setShowDetails] = useState(false);

  // Like state
  const [liked, setLiked] = useState(false);

  // Calculate line total
  const lineTotal = price * qty;

  return (
    <div className="card">

      <h3>
        {name}

        <button onClick={() => setLiked(!liked)}>
          {liked ? "♥" : "♡"}
        </button>
      </h3>

      <p>Price: Rs {price}</p>

      {soldOut && <Badge text="Sold out" />}

      {!soldOut && (
        <>
          {left < 5 && <p>Only {left} left!</p>}

          <button onClick={() => setQty(Math.max(1, qty - 1))}>
            -
          </button>

          <span> Quantity: {qty} </span>

          <button onClick={() => setQty(qty + 1)}>
            +
          </button>

          <p>Line total: Rs {lineTotal}</p>
        </>
      )}

      <button onClick={() => setSoldOut(!soldOut)}>
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>{description}</p>}

    </div>
  );
}

export default ProductCard;


