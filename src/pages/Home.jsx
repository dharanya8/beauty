import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import Carousel from "../components/Carousel";
import About from "../components/About";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="marquee-strip">
        <div className="marquee-inner" />
      </div>
      <ProductGrid />
      <Carousel />
      <About />
    </>
  );
}