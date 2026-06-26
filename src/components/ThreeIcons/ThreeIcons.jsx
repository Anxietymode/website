import React from 'react';
import './ThreeIcons.css';
import { featuresMock } from "../Hero/java"; 

function ThreeIcons() {
  return (
    <div className="three-icons-section">
      <div className="tri-bloka-wrap">
        {featuresMock.map((feature) => (
          <div className="odin-blok" key={feature.id}>
            <div className={`kruglaya-ikona ${feature.bgClass}`}>
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ThreeIcons;