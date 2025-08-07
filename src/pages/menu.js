import React from 'react';
import ProductCard from '../components/productcard';
import cakeImage from '../assets/cake.jpg';
import Vanilla from '../assets/Vanilla-Pastry.jpg';
import Strawberry from '../assets/starwberry-tart.jpg';
import RedVelvet from '../assets/red-velvet.jpg';
import Blueberry from '../assets/blueberry-muffin.jpg';
import Banana from '../assets/banana-bread.jpg';
import Tiramisu from '../assets/tiramisu.jpg';
import Caramel from '../assets/caramel-brownie.jpg';
import Cheesecake from '../assets/cheesecake.jpg';
import Macha from '../assets/macha-mousse.jpg';
import Blackforest from '../assets/Black-Forest.jpg';
import Truffle from '../assets/choco-truffle.jpg';


function Menu() {
  const products = [
    { name: 'Chocolate Cake', image: cakeImage, price: 250 },
    { name: 'Vanilla Pastry', image: Vanilla, price: 150 },
    { name: 'Strawberry Tart', image: Strawberry, price: 180 },
    { name: 'Red Velvet', image: RedVelvet, price: 120 },
    { name: 'Blueberry Muffin', image: Blueberry, price: 140 },
    { name: 'Banana Bread', image: Banana, price: 200 },
    { name: 'Tiramisu', image: Tiramisu, price: 250 },
    { name: 'Caramel Fudge Brownie', image: Caramel, price: 200 },
    { name: 'Cheesecake', image: Cheesecake, price: 250 },
    { name: 'Macha Mouse', image: Macha, price: 280 },
    { name: 'Black forest', image: Blackforest, price: 200 },
    { name: 'Choco Truffle', image: Truffle, price: 240 },
  ];

  return (
    <div className="menu">
      <h2>Our Menu</h2>
      <div className="product-grid">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
}

export default Menu;
