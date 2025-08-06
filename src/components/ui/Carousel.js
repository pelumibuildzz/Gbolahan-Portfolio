import React from "react";

const Carousel = ({ images, width = 400, height = 300, speed = 20000 }) => {
  // Calculate the total width needed for one complete set of images
  const gap = 24; // 1.5rem gap between images
  const totalWidth = images.length * (width + gap);

  return (
    <div className="relative overflow-hidden w-full">
      <div
        className="flex animate-infinite-scroll"
        style={{
          width: `${totalWidth * 2}px`, // Double width for seamless loop
          animationDuration: `${speed}ms`,
          gap: `${gap}px`,
        }}
      >
        {/* First set of images */}
        {images.map((image, index) => (
          <div
            key={`set1-${index}`}
            className="flex-shrink-0"
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            <img
              src={image.src}
              alt={image.alt || `Carousel image ${index + 1}`}
              className="w-full h-full object-cover rounded-lg shadow-md"
              loading="lazy"
            />
          </div>
        ))}
        {/* Duplicate set for seamless infinite loop */}
        {images.map((image, index) => (
          <div
            key={`set2-${index}`}
            className="flex-shrink-0"
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            <img
              src={image.src}
              alt={image.alt || `Carousel image ${index + 1}`}
              className="w-full h-full object-cover rounded-lg shadow-md"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
