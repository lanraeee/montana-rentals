import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Fleet from "./components/Fleet";
import Experience from "./components/Experience";
import Membership from "./components/Membership";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Fleet />
        <Experience />
        <Membership />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
