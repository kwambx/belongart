import { useNavigate } from "react-router";
import { useState } from "react";

function Signup() {
  const navigate = useNavigate();
  const [first_name, setfirst_name] = useState("");
  const [last_name, setlast_name] = useState("");
  const [email, setemail] = useState("");
  const [phone_number, setphone_number] = useState("");
  const [password, setpassword] = useState("");
  const [confirm_password, setconfirm_password] = useState("");
  const [role, setRole] = useState("buyer"); // ✅ default role

  const handlesignup = () => {
    if (password !== confirm_password) {
      alert("Passwords do not match!");
      return;
    }

    const signupData = {
      first_name,
      last_name,
      email,
      phone_number,
      password,
      role, // ✅ include role
    };

    const url = "http://127.0.0.1:8000/api/register/";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupData),
    };

    fetch(url, options)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if ("email" in data) {
          navigate("/login");
        }
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="min-h-screen flex justify-center ml-80 my-6">
      <div className="w-200 rounded-lg p-8">
        <h2 className="text-4xl font-bold mb-6 mx-12">Create Account</h2>

        <div className="space-y-4">
          {/* Name fields */}
          <div className="flex gap-5">
            <input
              type="text"
              placeholder="First Name"
              value={first_name}
              onChange={(e) => setfirst_name(e.target.value)}
              className="w-50 border p-4 rounded-2xl"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={last_name}
              onChange={(e) => setlast_name(e.target.value)}
              className="w-50 border p-4 rounded-2xl"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="w-105 border p-4 rounded-2xl"
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone_number}
            onChange={(e) => setphone_number(e.target.value)}
            className="w-105 border p-4 rounded-2xl"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-105 border p-4 rounded-2xl"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm_password}
            onChange={(e) => setconfirm_password(e.target.value)}
            className="w-105 border p-4 rounded-2xl"
          />

          {/* Role Dropdown */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-105 border p-4 rounded-2xl"
          >
            <option value="buyer">Buyer</option>
            <option value="artist">Artist</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          onClick={handlesignup}
          className="w-105 bg-black text-white py-4 mt-6 hover:bg-green-700"
        >
          Create Account
        </button>

        <p className="text-center text-gray-600 mt-6 ml-30">
          Already Have An Account?{" "}
          <a href="login" className="text-green-600 font-semibold hover:underline">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
