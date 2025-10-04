import React from "react";
import heroImage from "../assets/restauranfood.jpg"; 

const Hero = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "400px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: "1rem"
      }}
    >
      <h2>30% Off This Weekend</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Suspendisse euismod...
      </p>   
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate possimus, ex atque molestiae est magnam optio nobis alias voluptate commodi dolore sapiente asperiores, libero voluptates repudiandae, vitae a nemo sunt.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur tenetur, consectetur debitis optio rerum porro nulla perspiciatis, veniam incidunt itaque mollitia beatae dolorem quis ratione sint quam excepturi commodi doloribus!</p>
    </section>
  );
};

export default Hero;

