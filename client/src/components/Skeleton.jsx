import React from 'react';

const Skeleton = ({ type = 'card' }) => {
  if (type === 'row') {
    return (
      <div className="mb-8">
        <div className="h-6 w-48 bg-gray-800 rounded mb-4 skeleton"></div>
        <div className="flex space-x-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="flex-none w-[160px] md:w-[200px] lg:w-[240px] aspect-[2/3] bg-gray-800 rounded-md skeleton"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'banner') {
    return (
      <div className="h-[60vh] md:h-[80vh] bg-gray-900">
        <div className="h-full flex items-center px-4 md:px-12">
          <div className="w-full max-w-2xl space-y-4">
            <div className="h-12 bg-gray-800 rounded w-3/4 skeleton"></div>
            <div className="h-4 bg-gray-800 rounded w-full skeleton"></div>
            <div className="h-4 bg-gray-800 rounded w-5/6 skeleton"></div>
            <div className="flex space-x-4 pt-4">
              <div className="h-10 w-32 bg-gray-800 rounded skeleton"></div>
              <div className="h-10 w-32 bg-gray-800 rounded skeleton"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default card skeleton
  return (
    <div className="flex-none w-[160px] md:w-[200px] lg:w-[240px] aspect-[2/3] bg-gray-800 rounded-md skeleton"></div>
  );
};

export default Skeleton;
