import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Trip from "../components/Trip";
import heroService from "../assets/hero-service.jpg";

function Service() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={heroService}
        title="Service"
        text=""
        btnClass="hide"
      />
      <Trip />
      <Footer />
    </>
  );
}

export default Service;
