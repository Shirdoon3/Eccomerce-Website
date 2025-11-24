import React from "react";

const SkeletonProduct = () => {
  return (
   <div className="animate-pulse hover:shadow-md hover:rounded-md transition duration-300">
      {/* Image Placeholder */}
      <div className="w-full h-58 bg-gray-300 rounded"></div>

      {/* Content Placeholder */}
      <div className="p-4 space-y-4">
        {/* Title */}
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>

        {/* Price and Icons */}
        <div className="flex justify-between items-center">
          {/* Price */}
          <div className="h-4 bg-gray-300 rounded w-16"></div>

          {/* Icons */}
          <div className="flex space-x-2">
            <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
            <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

  );
};

export default SkeletonProduct;
