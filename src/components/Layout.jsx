import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import CartPanel from "./CardPanel";
import Toast from "./Toast";
import Footer from "./Footer";
import { useCart } from "../hooks/useCart";

export default function Layout() {
  const { cartCount, toastMsg } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-[#f5f0eb]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onLogoClick={() => navigate("/")}
      />

      <Outlet />

      <Footer />

      {cartOpen && (
        <CartPanel
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            setCartOpen(false);
            navigate("/cart");
          }}
        />
      )}

      <Toast message={toastMsg} />
    </div>
  );
}
