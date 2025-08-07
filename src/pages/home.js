import React from "react";
import Homeimg from '../assets/home.jpg'; // Replace with your actual image path

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <div className="text-section">
          <h2>Welcome to <span className="highlight">Sweet Bites!</span></h2>
          <p>Experience the magic of handmade treats, baked fresh every single day.</p>

          <h3>✨ Why Our Customers Love Us:</h3>
          <ul>
            <li>✔️ 100% fresh ingredients</li>
            <li>✔️ Wide variety of cakes, pastries & desserts</li>
            <li>✔️ Custom cakes for every occasion</li>
            <li>✔️ Affordable pricing & quick delivery</li>
          </ul>

          <p className="slogan">"One bite is never enough!"</p>
          <p className="cta">Order now and add sweetness to your day!</p>
        </div>

        <div className="image-section">
          <img src={Homeimg} alt="Delicious chocolate cake" />
        </div>
      </div>
    </div>
  );
}

export default Home;
