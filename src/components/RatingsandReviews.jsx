
import { useState } from "react";

// Sample reviews data
const sampleReviews = {
  1: [
    {
      id: 1,
      userName: "Emily Carter",
      rating: 5,
      date: "March 15, 2024",
      comment: "Absolutely stunning piece! The craftsmanship is exceptional and it arrived beautifully packaged. Highly recommend! The diamond clarity is superb and it fits perfectly."
    },
    {
      id: 2,
      userName: "Sophia Martinez",
      rating: 4,
      date: "February 28, 2024",
      comment: "Beautiful design and quality. The gold finish is perfect. Only minor suggestion - packaging could be improved, but overall a great purchase."
    },
    {
      id: 3,
      userName: "Olivia Thompson",
      rating: 5,
      date: "February 10, 2024",
      comment: "Exceeded my expectations! Will definitely buy again from this collection. The attention to detail is remarkable."
    }
  ],
  2: [
    {
      id: 1,
      userName: "Isabella White",
      rating: 5,
      date: "March 10, 2024",
      comment: "This ring is breathtaking! The halo setting makes the diamond look even more brilliant. Love it! Perfect engagement ring."
    },
    {
      id: 2,
      userName: "Ava Johnson",
      rating: 5,
      date: "February 20, 2024",
      comment: "Perfect engagement ring. My fiancée couldn't stop smiling. Quality is top-notch and shipping was fast."
    },
    {
      id: 3,
      userName: "Mia Williams",
      rating: 4,
      date: "January 28, 2024",
      comment: "Very elegant piece. Sizing was accurate. Would recommend to others looking for quality jewellery."
    }
  ]
};

// Default reviews for products without specific data
const defaultReviews = [
  {
    id: 1,
    userName: "Emma Wilson",
    rating: 5,
    date: "March 1, 2024",
    comment: "Beautiful jewellery piece! The quality is outstanding and it looks even better in person. Very satisfied with my purchase."
  },
  {
    id: 2,
    userName: "Charlotte Brown",
    rating: 4,
    date: "February 15, 2024",
    comment: "Great product, very satisfied with the purchase. The delivery was prompt and packaging was elegant."
  },
  {
    id: 3,
    userName: "Amelia Davis",
    rating: 5,
    date: "January 30, 2024",
    comment: "Absolutely love it! The attention to detail is amazing. Will definitely buy from here again."
  }
];

export default function RatingsAndReviews({ productId }) {
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [userComment, setUserComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviews, setReviews] = useState(() => {
    const productReviews = sampleReviews[productId];
    return productReviews ? [...productReviews] : [...defaultReviews];
  });
  const [showSuccess, setShowSuccess] = useState(false);

  // Calculate average rating
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  // Rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: (reviews.filter(r => r.rating === star).length / totalReviews) * 100
  }));

  // Handle star click
  const handleStarClick = (rating) => {
    setUserRating(rating);
  };

  // Handle star hover
  const handleStarHover = (rating) => {
    setHoverRating(rating);
  };

  const handleStarLeave = () => {
    setHoverRating(0);
  };

  // Handle review submission
  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (userRating === 0) {
      alert("Please select a rating");
      return;
    }
    
    if (!userComment.trim()) {
      alert("Please write a comment");
      return;
    }
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newReview = {
        id: reviews.length + 1,
        userName: "You",
        rating: userRating,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        comment: userComment.trim()
      };
      
      setReviews([newReview, ...reviews]);
      setUserRating(0);
      setUserComment("");
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 3000);
      setIsSubmitting(false);
    }, 500);
  };

  // Render stars
  const renderStars = (rating, interactive = false, onClick = null, onHover = null, onLeave = null) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = interactive ? (hoverRating ? i <= hoverRating : i <= rating) : i <= rating;
      stars.push(
        <span
          key={i}
          className={`review-star ${isFilled ? 'filled' : 'empty'} ${interactive ? 'interactive' : ''}`}
          onClick={interactive ? () => onClick(i) : null}
          onMouseEnter={interactive ? () => onHover(i) : null}
          onMouseLeave={interactive ? onLeave : null}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="ratings-reviews-container">
      {/* Header */}
      <div className="reviews-header">
        <h3 className="reviews-title">Customer Reviews</h3>
        
        {/* Rating Summary */}
        <div className="rating-summary-wrapper">
          <div className="">
            <div className="average-rating-number">{averageRating.toFixed(1)}</div>
            <div className="average-rating-stars">
              {renderStars(Math.round(averageRating))}
            </div>
            <div className="total-reviews-count">Based on {totalReviews} reviews</div>
          </div>
          
          <div className="rating-bars">
            {ratingDistribution.map(({ star, percentage }) => (
              <div key={star} className="rating-bar-item">
                <span className="rating-star-label">{star} </span>
                <div className="rating-bar-track">
                  <div className="rating-bar-fill" style={{ width: `${percentage}%` }}></div>
                </div>
                <span className="rating-percentage">{Math.round(percentage)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Write Review Form */}
      <div className="">
      
        <h4>Write a Review</h4>
        <form onSubmit={handleSubmitReview} className="review-form">
          <div className="form-rating">
            <label>Your Rating</label>
            <div className="star-rating-selector">
              {renderStars(userRating, true, handleStarClick, handleStarHover, handleStarLeave)}
            </div>
          </div>
         
          <div className="form-comment">
            <label>Your Review</label>
            <textarea
              rows="4"
              value={userComment}
              onChange={(e) => setUserComment(e.target.value)}
              placeholder="Share your experience with this product..."
            />
          </div>
          
          <button type="submit" className="submit-review-button" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
       
        {showSuccess && (
          <div className="review-success-message">
            ✓ Thank you for your review!
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="reviews-list"style={{marginTop:"1.95rem"}}>
        {reviews.map((review, index) => (
          <div key={review.id} className={`review-card ${index === 3 ? 'latest' : ''}`}>
            <div className="review-card-header">
              <div className="reviewer-details">
                <span className="reviewer-name">{review.userName}</span>
                <span className="review-date">{review.date}</span>
              </div>
              <div className="review-rating-stars">
                {renderStars(review.rating)}
              </div>
            </div>
            <div className="review-comment">
              {review.comment}
            </div>
          </div>
        ))}
      </div>
     
    </div>
  );
}