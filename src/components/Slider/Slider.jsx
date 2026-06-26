import React from 'react';
import './Slider.css';

function Slider({ list }) {
  return (
    <div className="slider-section">
      <h2>{list.title}</h2>
      
      <div className="slider-content-layout">
        <div className="slider-phone-wrapper">
          <img src={list.phoneImg} alt="Slider Phone" className="slider-phone-img" />
        </div>

        <div className="slides-container">
          {list.slides.map((slide, index) => (
            <div className="slide-card" key={index}>
              <p>"{slide.comment}"</p>
              <h4>{slide.user}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Slider;