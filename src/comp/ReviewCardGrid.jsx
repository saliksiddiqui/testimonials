import React, { useState } from "react";
import ReviewCard from "./ReviewCard";

const ReviewCardGrid = ({ reviews }) => {
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);

  return (
    <div className="my-16">
      <div className="grid gap-8">
        {displayedReviews.map((review, idx) => (
          <div
            key={idx}
            className={`
              w-full sm:max-w-sm md:max-w-md 
              ${idx % 2 === 0 
                ? "justify-self-start" 
                : "xl:ml-70 hover:ml-0 transition-all duration-500 ease-in-out"}
            `}
          >
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-6 py-3 bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-semibold rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all"
        >
          {showAll ? "Show Less Reviews" : "Show More Reviews"}
        </button>
      </div>
    </div>
  );
};

export default ReviewCardGrid;
