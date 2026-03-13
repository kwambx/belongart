import { useParams } from "react-router";
import { useEffect, useState } from "react";

function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

useEffect(() => {
  fetch(`http://127.0.0.1:8000/api/products/${id}/`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => setProduct(data))
    .catch((err) => console.error("Error fetching product:", err));
}, [id]);


  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">{product.name}</h2>
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover mb-4"
        />
      )}
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-green-600 font-bold text-xl mb-4">ksh {product.price}</p>
    </div>
  );
}

export default SingleProduct;
