import CartProduct from "../components/CartProduct";
function CartPage({ cartItems, onRemove, onIncrease, onDecrease,subtitle }) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = 300; 
  const total = subtotal + deliveryFee;

const handlePayment = async () => {
  try {
    const token = localStorage.getItem("access_token"); 

    const response = await fetch("http://127.0.0.1:8000/api/mpesa/stk/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("access_token")}`,      },
      body: JSON.stringify({
        phone: "2547XXXXXXXX",
        amount: total,
        order_id: 1,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }

    const data = await response.json();
    alert(data.CustomerMessage || "Payment request sent to your phone.");
  } catch (err) {
    console.error("Payment error:", err);
    alert("Payment failed. Please try again.");
  }
};





  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartProduct
              key={item.id}
              product={item}
              onRemove={onRemove}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
            />
          ))}
          <div className="mt-6 text-right font-semibold">
            Total: KSh {total}
          </div>
        </>
      )}

<div className="mt-8 border-t pt-4">
            <h3 className="text-xl font-semibold mb-2">Checkout</h3>
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>KSh {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery (Nairobi):</span>
              <span>KSh {deliveryFee}</span>
            </div>
            <div className="flex justify-between font-bold mt-2">
              <span>Total:</span>
              <span>KSh {total}</span>
            </div>
            <button 
              onClick={handlePayment}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded">
              Proceed to Payment
            </button>
          </div>



    </div>
  );
}

export default CartPage;
