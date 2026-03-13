import { useState } from "react";

function Product({ id, title, artist, county, size, price, origPrice, img, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!added) {
      onAddToCart({ id, title, artist, county, size, price, origPrice, img });
      setAdded(true);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
      <img
        src={img}
        alt={title}
        className="w-full h-64 object-cover rounded"
      />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="text-gray-600">{artist}, {county}</p>
      <p className="text-sm text-gray-500">{size}</p>
      <p className="text-green-600 font-bold mt-2">
        KSh {price} <span className="text-xs text-gray-500 p-2">With deal</span>
      </p>
      <p className="text-gray-400 text-sm">(KSh {origPrice} Orig. Price)</p>
      <button
        onClick={handleAdd}
        className={`mt-4 w-full py-2 rounded ${added ? "bg-red-600 text-white" : "bg-black text-white hover:bg-green-600"}`}
      >
        {added ? "Added to Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default Product;
