import Products from "../components/Products";
import Hero from "../components/Hero";
import masterpiece from "../assets/images/masterpiece.jpg";
import trudy from "../assets/images/trudy.jpg";
import nature from "../assets/images/nature.jpg";

function Home({ onAddToCart }) {
  return (
    <div>
      <Hero images={[trudy, masterpiece, nature]} interval={5000} />
      <Products onAddToCart={onAddToCart} />
      
    </div>
  );
}

export default Home;
