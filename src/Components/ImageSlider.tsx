import React, { useState } from "react";
import "./Design_Sheet.css";

interface ImageSliderProps {
  images: string[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (

    <div className="slider-container">

      <div className="slider-image-box">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className={`slider-image ${
              index === currentIndex ? "active" : ""
            }`}
            alt="slider"
          />
        ))}

        {/* ARROWS ON IMAGE */}
        <div className="slider-buttons">
          <button className="arrow-btn" onClick={prevSlide}>❮</button>
          <button className="arrow-btn" onClick={nextSlide}>❯</button>
        </div>
      </div>

    </div>
  );
};

export default ImageSlider;
