
import { useState } from "react";
import { useNavigate } from "react-router";

import React from "react";


function Login() {
  
     const navigate = useNavigate();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const handleLogin = () => {
 
    const loginData = { email, password };

    const url = "http://127.0.0.1:8000/api/login/";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    };
    


fetch("http://127.0.0.1:8000/api/login/", options)
  .then((res) => res.json())
  .then((data) => {
    if (data.access) {
      if (data.role === "buyer") navigate("/shop");
      else if (data.role === "artist") navigate("/artistdashboard");
      else if (data.role === "admin") navigate("/admin-panel");
    }
  });

    fetch(url, options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log(data);
        if ("access_token" in data) {
          localStorage.setItem("user", JSON.stringify(data));
          if (data.user_data.is_staff === true) {
            navigate("/admin");
          } else {
            navigate("/shop");
          }
        }
      });

    // console.log("Login Data:", loginData);
  };

  return (
    <div className="m-auto  flex justify-center mt-20 bg-gray-200">
     
      <div className="w-150 p-8">
        <h2 className="text-2xl font-bold mb-6 text-center mr-30" >
          Login to your Account
        </h2>
        <div className="space-y-20">
          {" "}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="w-100 border p-6 rounded-4xl border-grey-400 ouline-grey-400 shadow-lg shadow-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-100 border p-6 rounded-4xl outline-gray-500 border-gray-500 shadow-lg shadow-gray-400"
          />
         
        </div>
        <button
          onClick={handleLogin}
          className="w-100 bg-black text-white py-6 rounded-4xl mt-10 hover:bg-green-700 "
        >
          {" "}
          Sign In{" "}
        </button>
        <div className="flex items-center my-6">
          <hr className="flex border-gray-300" />
          <hr className="flex border-gray-300" />{" "}
        </div>
      
        <p className="mx-12 text-gray-600 mt-6 py-4">
          {" "}
          Don't Have An Account Yet?{" "}
          <a
            href="signup"
            className="text-green-600 font-semibold hover:underline"
          >
            Sign Up 
          </a>{" "}
        </p>{" "}
      </div>
    </div>
  );
}
export default Login;
