import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

import Hero from "../components/Hero";
import MarqueeStrip from "../components/MarqueeStrip";
import ProductGrid from "../components/Productgrid";
import EditorialBanner from "../components/Editorialbanner";

export default function HomePage() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Hero onShopNow={scrollToProducts} />
      <MarqueeStrip />
      <ProductGrid onAddToCart={addToCart} />
      <EditorialBanner onCtaClick={() => navigate("/cart")} />
    </>
  );
}
