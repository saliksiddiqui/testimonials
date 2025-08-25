import React from "react";
import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";


const StarRating = ({ rating }) => {
  const stars = Array(5).fill(0);
  return (
    <div className="flex items-center gap-1 ">
    
      <div className="flex text-2xl ">
        <div className="flex text-amber-400">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>
      <div className="text-gray-400">
        <FaRegStar />
      </div>
      </div>

      <span className="ml-2 font-semibold text-gray-800">
        {rating.toFixed(1)}
      </span>
    </div>
  );
};

export default StarRating;
