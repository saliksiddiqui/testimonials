import React from 'react'
import StarRating from './StarRating';

const ReviewCard = ({ review }) => {
  return (
    
    <div
      className={`relative w-full xl:min-w-200 bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-gray-200  hover:scale-105 hover:shadow-2xl hover:w-260 transition-all duration-500`}
    >
      <div className="flex items-center gap-3 ">
        {review.avatar ? (
          <img
            src={review.avatar}
            alt={review.name}
            className="w-12 h-12 rounded-full"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold">
            {review.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-bold">{review.name}</p>
          <p className="text-xs text-gray-500">
            {review.date} • {review.location}
          </p>
        </div>
      </div>
      <div className="mt-3">
        <StarRating rating={review.rating} />
      </div>
      <h4 className="italic font-bold mt-2">{review.title}</h4>
      <p className="text-gray-700 mt-2 text-justify">{review.text}</p>
      <p className="text-sm mt-3 text-gray-600">
        <b>Product:</b> {review.product}
      </p>
    </div>
    
  );
};

export default ReviewCard