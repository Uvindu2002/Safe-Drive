import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingForm from "./components/BookingForm";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import Rates from "./components/Rates";
import Reviews from "./components/Reviews";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BookingForm />
        <WhyChooseUs />
        <About />
        <Rates />
        <Reviews />
        <Stats />
      </main>
      <Footer />
    </>
  );
}
