import React from "react";
import aboutImage from '../assets/cake.jpg'; // replace with your actual image

function AboutUs() {
  return (
    <div className="about">
      <div className="about-content">
        <div className="about-text">
          <h2>About <span className="highlight">Sweet Bites</span></h2>
          <p>
            At Sweet Bites, we believe every dessert tells a story. What started as a small family bakery in a cozy kitchen is now your go-to place for cakes, pastries, and unforgettable sweet moments.
          </p>

          <h3>🎂 Our Journey</h3>
          <p>
            Founded in 2015, Sweet Bites grew from a passion for baking and a love for spreading happiness. With every cupcake and custom cake, we aim to bring joy to your celebrations — big or small.
          </p>

          <h3>🍰 Our Promise</h3>
          <ul>
            <li>✔️ Freshly baked every day</li>
            <li>✔️ No preservatives — only real ingredients</li>
            <li>✔️ Customized designs for every occasion</li>
            <li>✔️ Friendly service with a personal touch</li>
          </ul>

          <p className="quote">"Baking is love made visible." - Our Head Baker</p>
        </div>

        <div className="about-image">
          <img src={aboutImage} alt="Our bakery team" />
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
