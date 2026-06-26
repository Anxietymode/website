import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import ThreeIcons from './components/ThreeIcons/ThreeIcons';
import Tools from './components/Tools/Tools';
import Focus from './components/Focus/Focus';
import Slider from './components/Slider/Slider';
import Faq from './components/Faq/Faq';
import BottomCta from './components/BottomCta/BottomCta';
import Footer from './components/Footer/Footer';
import './App.css';

import PhoneTwo from "./assets/Col (1).png";
import PhoneThere from "./assets/Col.png";
import Phoneone from "./assets/Col (3).png";

const toolsData = [
  {
    mainTitle: "All the essential tools",
    mainSubtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    phoneImg: PhoneTwo,
    rightTitle: "Semper feugiat",
    rightText: "Proin arcu aliquet tristique in nec adipiscing elementum dui sit. Ut in eu convallis cras vulputate ultrices amet, libero pretium felis ac id sapien facilisi.",
    features: [
      { title: "Malesuada feugiat magna in" },
      { title: "Tempus adipiscing id" }
    ]
  }
];

const focusData = [
  {
    mainTitle: "Focus on what matters",
    mainSubtitle: "Eget at purus mauris euismod metus vitae eget. Diam massa venenatis pellentesque facilisis nunc, varius.",
    phoneImg: PhoneThere,
    features: [
      { 
        title: "Bibendum gravida dolor egestas aliquam", 
        text: "Egestas tincidunt hendrerit nibh platea sit vivamus aenean rhoncus etiam. Tristique amet, sed ac ac dolor habitant. Mauris duis neque molestie venenatis nibh hendrerit pharetra.",
        isActive: true 
      },
      { title: "Egestas lorem eget", text: "", isActive: false },
      { title: "Tellus eget feugiat sit", text: "", isActive: false }
    ]
  }
];

const sliderData = [
  {
    title: "What our users say",
    phoneImg: Phoneone,
    slides: [
      { user: "“ Id urna, nisl, ut quam. Diam suspendisse fringilla quam arcu mattis est velit in. Nibh in purus sit convallis phasellus ut. At vel erat ultricies commodo. Neque suspendisse a habitasse commodo. ”", comment: "Marie Poirot" }
    ]
  }
];

function App() {
  return (
    <div className="main-wrapper">
      <Header />
      <Hero />
      <ThreeIcons />

      {toolsData.map((item, index) => (
        <Tools key={index} list={item} />
      ))}

      {focusData.map((item, index) => (
        <Focus key={index} list={item} />
      ))}

      {sliderData.map((item, index) => (
        <Slider key={index} list={item} />
      ))}

      <Faq />
      <BottomCta />
      <Footer />
    </div>
  );
}

export default App;