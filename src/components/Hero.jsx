import React from 'react';
import './Hero.css';
import buffetImg from '../assets/buffet.jpg';
const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${buffetImg})` }}>
      <div className="hero__content">
        <h2>Delicious Food, Delivered To You</h2>
        <p>
          Choose your favorite meal from our broad selection of available meals and enjoy a delicious lunch or dinner at home.<br />
          <br />
          All our meals are cooked with high-quality ingredients, just-in-time and of course by experienced chefs!
        </p>
      </div>
    </section>
  );
};

export default Hero;
