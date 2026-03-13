// import Product from "./Product";
// import lilly from "../assets/images/lilly.jpg";
// import nature from "../assets/images/nature.jpg";
// import electra from "../assets/images/electra.jpg";
// import parenthood from "../assets/images/parenthood.jpg";
// import trudy from "../assets/images/trudy.jpg";
// import future from "../assets/images/future.jpg";
// import buble from "../assets/images/buble.jpg";
// import town from "../assets/images/town.jpg";

// function Products({ onAddToCart }) {
//   const products = [
//     { id: 1, title: "Lilly", artist: "Jane Doe", county: "Nairobi", size: "60x80cm", price: 35000, origPrice: 40000, img: lilly },
//     { id: 2, title: "Nature", artist: "John Doe", county: "Kiambu", size: "50x70cm", price: 28000, origPrice: 32000, img: nature },
//     { id: 3, title: "Electra", artist: "Mary Ann", county: "Machakos", size: "70x90cm", price: 42000, origPrice: 48000, img: electra },
//     { id: 4, title: "Parenthood", artist: "Peter Kim", county: "Nakuru", size: "80x100cm", price: 50000, origPrice: 55000, img: parenthood },
//     { id: 5, title: "Trudy", artist: "Lucy W.", county: "Mombasa", size: "60x60cm", price: 30000, origPrice: 35000, img: trudy },
//     { id: 6, title: "Future", artist: "Sam K.", county: "Kisumu", size: "90x120cm", price: 60000, origPrice: 65000, img: future },
//     { id: 7, title: "Buble", artist: "Anne M.", county: "Nyeri", size: "40x50cm", price: 20000, origPrice: 25000, img: buble },
//     { id: 8, title: "Town", artist: "David O.", county: "Eldoret", size: "100x150cm", price: 75000, origPrice: 80000, img: town },
//   ];

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-4xl font-bold mb-6">Available Artworks</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {products.map((p) => (
//           <Product key={p.id} {...p}  onAddToCart={() => onAddToCart(p)} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Products;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Shop({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [addedItems, setAddedItems] = useState({}); // track added per product

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const handleAdd = (product) => {
    if (!addedItems[product.id]) {
      onAddToCart(product);
      setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Shop</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow">
            <Link to={`/product/${product.id}`}>
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover mb-2"
                />
              )}
              <h3 className="font-semibold">{product.name}</h3>
            </Link>

            <p className="text-gray-600">{product.description}</p>
            <p className="text-green-600 font-bold mt-2">ksh {product.price}</p>

            <button
              onClick={() => handleAdd(product)}
              className={`mt-4 w-full py-2 rounded ${
                addedItems[product.id]
                  ? "bg-red-600 text-white"
                  : "bg-black text-white hover:bg-green-600"
              }`}
            >
              {addedItems[product.id] ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;


