
import Avatar from './Avatar'
import Rating from './Rating'

function ReviewCard({ name, comment }) {
  return (
    <div className="review">
      <Avatar />
      <div>
        <strong>{name}</strong> <Rating />
        <p>{comment}</p>
      </div>
    </div>
  )
}

export default ReviewCard
