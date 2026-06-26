import React from 'react';
import './Focus.css';

function Focus({ list }) {
  return (
    <div className="focus-blok">
      <div className="focus-header">
        <h2 className="focus-section-title">{list.mainTitle}</h2>
        <p className="focus-section-subtitle">{list.mainSubtitle}</p>
      </div>

      <div className="focus-content">
        <div className="focus-left">
          <div className="focus-phone-mockup">
            <img src={list.phoneImg} alt="Focus Phone" />
          </div>
        </div>
        
        <div className="focus-right">
          {list.features.map((item, index) => (
            <div className={`focus-item ${item.isActive ? 'focus-item-active' : ''}`} key={index}>
              <div className={`focus-line ${item.isActive ? 'focus-line-blue' : 'focus-line-gray'}`}></div>
              <div className="focus-item-text">
                <h3>{item.title}</h3>
                {item.text && <p>{item.text}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="focus-bottom-action">
        <button className="focus-btn-primary">Get Started</button>
      </div>
    </div>
  );
}

export default Focus;