 function CartProduct({ product, onRemove }) {
  return (
    <div className="flex justify-between items-center border-b py-4">
      <div className="flex items-center space-x-4">
        <img src={product.image} alt={product.title} className="w-20 h-20 object-cover rounded" />
        <div>
          <h3 className="font-semibold">{product.title}</h3>
          <p>{product.artist}, {product.county}</p>
          <p>Qty: {product.qty}</p>
          <p className="text-green-600 font-bold">KSh {product.price}</p>
        </div>
      </div>
      <button onClick={() => onRemove(product.id)} className="text-red-600 hover:underline">
        Remove
      </button>
    </div>
  );
}
export default CartProduct