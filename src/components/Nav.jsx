import { ShoppingCart, UserPlus, LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import LOGO from "../assets/images/LOGO.png";
import { useEffect, useState } from "react";

function Nav({ cartCount }) {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("access_token"); // ✅ consistent key
      setIsLoggedIn(!!token);
    };

    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md px-2 py-4 flex justify-between items-center">
      <div><img src={LOGO} className="w-40" alt="Logo" /></div>

      <ul className="flex space-x-6 text-gray-700 font-medium cursor-pointer">
        <li><Link to="/" className="hover:text-green-600">Home</Link></li>
        <li><Link to="/about" className="hover:text-green-600">About</Link></li>
        <li><Link to="/contactpage" className="hover:text-green-600">Contact</Link></li>
        <li><Link to="/artistpage" className="hover:text-green-600">ArtistPortfolio</Link></li>
        <li><Link to="/shop" className="hover:text-green-600">Shop</Link></li>
      </ul>

      <div className="flex space-x-4 text-gray-700">
        <Link to="/CartPage" className="relative hover:text-green-600">
          <ShoppingCart size={24} />
          <span
            className={`absolute -top-2 -right-3 ${
              cartCount === 0 ? "bg-gray-400" : "bg-green-600"
            } text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center`}
          >
            {cartCount}
          </span>
        </Link>

        {!isLoggedIn ? (
          <>
            <Link to="/signup">
              <UserPlus size={22} className="hover:text-green-600 cursor-pointer" />
            </Link>
            <Link to="/login">
              <LogIn size={22} className="hover:text-green-600 cursor-pointer" />
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile">
              <button className="hover:text-green-600 cursor-pointer">👤</button>
            </Link>
            <button
              onClick={handleLogout}
              className="hover:text-red-600 cursor-pointer"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Nav;
