import { useEffect, useState } from "react";

function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setProducts);

    fetch("http://127.0.0.1:8000/api/admin/contacts/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setContacts);

    fetch("http://127.0.0.1:8000/api/admin/orders/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setOrders);
  }, [token]);

  const deleteProduct = (id) => {
    fetch(`http://127.0.0.1:8000/api/products/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => setProducts(products.filter((p) => p.id !== id)));
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      <h3 className="text-xl font-bold mt-6">Products</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ksh {p.price}
            <button
              onClick={() => deleteProduct(p.id)}
              className="ml-4 bg-red-600 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-bold mt-6">Contacts</h3>
      <ul>
        {contacts.map((c) => (
          <li key={c.id}>{c.first_name} {c.last_name} - {c.email}</li>
        ))}
      </ul>

      <h3 className="text-xl font-bold mt-6">Orders</h3>
      <ul>
        {orders.map((o) => (
          <li key={o.id}>
            {o.customer_name} ordered {o.product.name} - Status: {o.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminPanel;
