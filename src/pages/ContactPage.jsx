import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    budget: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 👇 Log the data before sending
    console.log("Data being sent to backend:", formData);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/contacts/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      const data = await res.json();
      console.log("Response from backend:", data);

      alert("Contact submitted successfully!");
      setFormData({ first_name: "", last_name: "", email: "", budget: "", message: "" });
    } catch (err) {
      console.error("Error submitting contact:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-lg mx-auto bg-white shadow rounded space-y-4">
      <input name="first_name" placeholder="First Name*" value={formData.first_name} onChange={handleChange} required className="w-full border p-2 rounded" />
      <input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} className="w-full border p-2 rounded" />
      <input type="email" name="email" placeholder="Email Address*" value={formData.email} onChange={handleChange} required className="w-full border p-2 rounded" />
      <input type="number" name="budget" placeholder="Budget*" value={formData.budget} onChange={handleChange} required className="w-full border p-2 rounded" />
      <textarea name="message" placeholder="Help us understand your taste..." value={formData.message} onChange={handleChange} className="w-full border p-2 rounded" />
      <button type="submit" className="w-full bg-black text-white py-2 rounded hover:bg-green-700">Submit</button>
    </form>
  );
}

export default ContactForm;
