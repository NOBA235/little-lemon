import React from "react";
import food1Image from '../assets/food1.avif';

const Specials = () => {
  return (
    <section className="specials">
      <div className="card">
        <img src="food1Image" alt="menu" />
        <h3>Our New Menu</h3>
        <p>Check out our wide varity of menus</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus autem exercitationem, mollitia quidem iure animi, quod hic non eius alias placeat! Accusantium ab animi expedita accusamus quo quos placeat deleniti.</p>
        <a href="#">See our new menu</a>
      </div>

      <div className="card">
        <img src="https://via.placeholder.com/200" alt="table" />
        <h3>Book a table</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <a href="#">Book your table now</a>
      </div>

      <div className="card">
        <img src="https://via.placeholder.com/200" alt="hours" />
        <h3>Opening Hours</h3>
        <p>
          Mon - Fri: 2pm - 10pm <br />
          Sat: 2pm - 11pm <br />
          Sun: 2pm - 9pm
        </p>
      </div>
    </section>
  );
};

export default Specials;

