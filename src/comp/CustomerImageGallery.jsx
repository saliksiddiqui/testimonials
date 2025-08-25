import React, { useState } from "react";
import StarRating from "./StarRating";
import { ImCross } from "react-icons/im";

const CustomerImageGallery = ({ images }) => {
  const [expanded, setExpanded] = useState([]);

  const handleExpand = (img) => {
    if (!expanded.includes(img)) {
      setExpanded([...expanded, img]); 
    }
  };

  const handleClose = (img) => {
    setExpanded(expanded.filter((item) => item !== img)); 
  };

  return (
    <div><div className="text-2xl font-bold">Customer Images</div>
    <div className="mt-3 flex flex-col gap-6">
      

      

      {expanded.map((img, idx) => (
        <div
          key={`expanded-${idx}`}
          className="relative border border-amber-200 rounded-2xl p-6 w-full shadow-2xl transition-all duration-500 flex flex-col md:flex-row gap-6 order-first"
        >
        
          <button
            className="absolute top-4 right-4 text-gray-600 hover:text-red-600 text-xl transition-colors"
            onClick={() => handleClose(img)}
          >
            <ImCross />
          </button>

      
          <div className="flex-shrink-0 w-full md:w-1/3">
            <img
              src={img.src}
              alt={img.name}
              className="w-full h-64 object-cover rounded-xl transition-all duration-500"
            />
          </div>

          {/* Right side content */}
          <div className="flex-1 flex flex-col text-2xl justify-center">
            <h3 className="font-bold text-lg">{img.name}</h3>
            <div className="mt-2">
              <StarRating rating={img.rating} />
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {img.date} • {img.location}
            </p>
            <h4 className="italic font-bold mt-3">{img.title}</h4>
            <p className="text-gray-700 mt-2 text-justify">{img.review}</p>
            <p className="text-sm mt-3 text-gray-600">
              <b>Product:</b> {img.product}
            </p>
          </div>
        </div>
      ))}

      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {images
          .filter((img) => !expanded.includes(img)) 
          .map((img, idx) => (
            <img
              key={`thumb-${idx}`}
              src={img.src}
              alt={img.name}
              onClick={() => handleExpand(img)}
              className="rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-500 shadow-md hover:shadow-lg border border-gray-300"
            />
          ))}
      </div>
    </div>
    </div>
  );
};

export default CustomerImageGallery;
