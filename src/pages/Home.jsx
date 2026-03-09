import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import HowItWorks from "../components/HowItWorks";
import WhoCanApply from "../components/WhoCanApply";
import Investors from "../components/Investors";
import FeaturedStartups from "../components/FeaturedStartups";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ApplyForm from "../components/ApplyForm";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <WhoCanApply />
      <Investors />
      <FeaturedStartups />
      <CTA />
      <Footer />
      <ApplyForm />
    </>
  );
};

export default Home;