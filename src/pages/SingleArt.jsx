import { ChevronLeft, ChevronRight } from "lucide-react";
import lilly from "../assets/images/lilly.jpg";

function SingleArt({ id, title, artist, price, size, medium, category, onAddToCart }) {
  const handleAdd = () => {
    onAddToCart({ id, title, artist, price, size, medium, category, img: lilly });
  };

  return (
    <div className="flex bg-white shadow-lg rounded-lg overflow-hidden max-w-[900px] h-[75vh] mx-auto my-10">
      {/* Image Section */}
      <div className="relative w-full h-64">
        <img src={lilly} alt={title} className=" object-cover" />

        <button
          className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Details Section */}
      <div className="p-6 flex-1">
        <label className="font-bold text-2xl text-green-600">Paint Name</label>
        <h2 className="text-xl font-bold mb-2">{title}</h2>

        <label className="font-bold text-2xl text-green-600">Artist Name</label>
        <p className="text-gray-600 mb-2">{artist}</p>

        <select name="category" className="border p-2 my-2">
          <option>Select category</option>
          <option>Expressionism</option>
          <option>Abstract</option>
        </select>

        <p className="text-sm text-gray-500 mb-2">
          {medium} • Size {size}
        </p>
        <p className="text-green-600 font-semibold mb-1">KSh {price}</p>

        <button
          onClick={handleAdd}
          className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-green-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default SingleArt;
