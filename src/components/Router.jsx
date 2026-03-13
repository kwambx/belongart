import { BrowserRouter, Route, Routes } from "react-router";
import { useState } from "react";
import Home from "../pages/Home";
import Layout from "./Layout";
import SingleArt from "../pages/SingleArt";
import ContactPage from "../pages/ContactPage";
import About from "../pages/About";
import ArtistLogin from "./ArtistLogin";
import CartPage from "../pages/CartPage";
import ArtistPage from "../pages/ArtistPage";
import land from "../assets/images/land.jpg";
import Shop from "./Shop";
import childhood from "../assets/images/childhood.jpg";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ArtistDashboard from "./ArtistDashboard";
import Dashboard from "./ArtistDashboard";
import AdminDashboard from "./Adminpanel";
import AdminPanel from "./Adminpanel";
import SingleProduct from "./SingleProduct";
import Portfolio from "../pages/ArtistPage";

function Router() {
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const [isArtistLoggedIn, setIsArtistLoggedIn] = useState(false);

  // ✅ Add to cart handler
  const handleAddToCart = (product) => {
    const existing = cartItems.find((p) => p.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  // ✅ Remove from cart
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((p) => p.id !== id));
  };

  // ✅ Increase quantity
  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)),
    );
  };

  // ✅ Decrease quantity
  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((p) =>
        p.id === id && p.qty > 1 ? { ...p, qty: p.qty - 1 } : p,
      ),
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout cartCount={cartCount}>
              <Home onAddToCart={handleAddToCart} />{" "}
            </Layout>
          }
        />
        <Route
          path="/singleart"
          element={
            <Layout cartCount={cartCount}>
              <SingleArt onAddToCart={handleAddToCart} />
            </Layout>
          }
        />
        <Route
          path="/cartpage"
          element={
            <Layout cartCount={cartCount}>
              <CartPage
                cartItems={cartItems}
                onRemove={removeFromCart}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
              />
            </Layout>
          }
        />
        <Route
          path="/contactpage"
          element={
            <Layout cartCount={cartCount}>
              <ContactPage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout cartCount={cartCount}>
              <About />
            </Layout>
          }
        />
        <Route
          path="/shop"
          element={
            <Layout cartCount={cartCount}>
              <Shop onAddToCart={handleAddToCart} />
            </Layout>
          }
        />
        <Route
          path="/artistlogin"
          element={<ArtistLogin onLogin={() => setIsArtistLoggedIn(true)} />}
        />
        <Route
          path="/artist"
          element={
            <Layout cartCount={cartCount}>
              <ArtistPage
                artist={{
                  name: "Alice",
                  story:
                    "I enjoy doing this art works they make my day complete",
                  artworks: [land, childhood],
                }}
              />
            </Layout>
          }
        />
        <Route
          path="/login"
          element={
            <Layout cartCount={cartCount}>
              <Login />
            </Layout>
          }
        />
        <Route
          path="/signup"
          element={
            <Layout cartCount={cartCount}>
              <Signup />
            </Layout>
          }
        />

        <Route
          path="/adminpanel"
          element={
            <Layout cartCount={cartCount}>
              <AdminPanel/>
            </Layout>
          }
        />



        <Route
          path="/artistdashboard"
          element={
            <Layout cartCount={cartCount}>
              <Dashboard/>
            </Layout>
          }
        />


        <Route
          path="/artistpage"
          element={
            <Layout cartCount={cartCount}>
            <Portfolio/>
            </Layout>
          }
        />



  <Route path="/product/:id" element={
    <Layout cartCount={cartCount}>
    <SingleProduct/>
    </Layout>
    
    } />



       
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
