import React from 'react'
import { reviews } from '../../../data/admindata'

const ReviewsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Customer Reviews</h1>
        <p className="text-neutral-500 mt-1">Monitor and respond to customer feedback</p>
      </div>
      
      <div className="grid gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-neutral-800">{review.customer}</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star text-xs ${i < review.rating ? 'text-amber-400' : 'text-neutral-200'}`}></i>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-neutral-500">{review.product}</p>
              </div>
              <span className="text-xs text-neutral-400">{review.date}</span>
            </div>
            <p className="text-neutral-700">{review.comment}</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-1.5 text-sm bg-beauty-pink-50 text-beauty-pink-600 rounded-lg hover:bg-beauty-pink-100">
                Reply
              </button>
              <button className="px-3 py-1.5 text-sm border border-neutral-200 rounded-lg hover:bg-neutral-50">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewsPage