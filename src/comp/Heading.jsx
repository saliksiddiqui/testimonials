import React from 'react'
import StarRating from './StarRating';
import peanut from "../../public/penut.png"
import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

const Heading = () => {
  return (
    <div className="relative text-center py-12">
      <img
        src={peanut}
        alt="Peanut Butter"
        className="absolute left-1/2 -translate-x-1/2 top-0 opacity-90 w-58 rotate-15 pointer-events-none"
      />
      <h2 className="text-3xl top-15 md:text-5xl font-extrabold relative z-10 font-archivo text-amber-950">
        What Our Peanut Butter Lovers Say
      </h2>


    

      <div className="flex items-center justify-center gap-1 mt-34 hover:text-3xl transition-all duration-300 ease-in-out ">
            <div className="flex text-2xl hover:text-3xl transition-all duration-300 ease-in-out ">
              <div className="flex text-amber-400 ">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className="text-gray-400">
              <FaRegStar />
            </div>
            </div>
             <p>4.7</p>
          </div>
          <p className="text-lg text-gray-500 mt-1">Based on 382 reviews</p>
    </div>
  );
};

export default Heading