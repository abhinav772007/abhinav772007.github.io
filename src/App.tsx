import { Backdrop } from "./components/Backdrop";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Currently } from "./components/Currently";
import { Blogs } from "./components/Blogs";
import { Footer } from "./components/Footer";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <Backdrop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Currently />
        <Blogs />
      </main>
      <Footer />
    </>
  );
}
