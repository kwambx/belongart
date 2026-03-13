import Product from "./Product";
import lilly from "../assets/images/lilly.jpg";
import nature from "../assets/images/nature.jpg";
import electra from "../assets/images/electra.jpg";
import parenthood from "../assets/images/parenthood.jpg";
import trudy from "../assets/images/trudy.jpg";
import future from "../assets/images/future.jpg";
import buble from "../assets/images/buble.jpg";
import town from "../assets/images/town.jpg";

function Products({ onAddToCart }) {
  const products = [
    { id: 1, title: "Lilly", artist: "Jane Doe", county: "Nairobi", size: "60x80cm", price: 35000, origPrice: 40000, img: lilly },
    { id: 2, title: "Nature", artist: "John Doe", county: "Kiambu", size: "50x70cm", price: 28000, origPrice: 32000, img: nature },
    { id: 3, title: "Electra", artist: "Mary Ann", county: "Machakos", size: "70x90cm", price: 42000, origPrice: 48000, img: electra },
    { id: 4, title: "Parenthood", artist: "Peter Kim", county: "Nakuru", size: "80x100cm", price: 50000, origPrice: 55000, img: parenthood },
    { id: 5, title: "Trudy", artist: "Lucy W.", county: "Mombasa", size: "60x60cm", price: 30000, origPrice: 35000, img: trudy },
    { id: 6, title: "Future", artist: "Sam K.", county: "Kisumu", size: "90x120cm", price: 60000, origPrice: 65000, img: future },
    { id: 7, title: "Buble", artist: "Anne M.", county: "Nyeri", size: "40x50cm", price: 20000, origPrice: 25000, img: buble },
    { id: 8, title: "Town", artist: "David O.", county: "Eldoret", size: "100x150cm", price: 75000, origPrice: 80000, img: town },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold mb-6">Available Artworks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <Product key={p.id} {...p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;
