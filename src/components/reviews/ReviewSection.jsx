

import ReviewCard from './ReviewCard'
import { reviews } from '../../data/reviews.js'

function ReviewSection() {
  let total = 0

  for (let i = 0; i < reviews.length; i++) {
    total += reviews[i].rating
  }

  const average = reviews.length > 0
    ? (total / reviews.length).toFixed(1)
    : 0

  return (
    <section className="review-section">
      <h2>What students say</h2>

      <h3>Average rating: {average}</h3>

      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first!</p>
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review.id}
            name={review.name}
            rating={review.rating}
            comment={review.comment}
          />
        ))
      )}
    </section>
  )
}

export default ReviewSection

