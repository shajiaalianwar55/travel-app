import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import heroAbout from "../assets/hero-about.jpg";

function About() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={heroAbout}
        title="About"
        text=""
        btnClass="hide"
      />
      <AboutUs />
      <Footer />
    </>
  );
}

export default About;
