import data from "./content/data";
import Hero from "./components/Hero/Hero";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import WhyLoveUs from "./components/WhyLoveUs/WhyLoveUs";
import FAQs from "./components/FAQs/FAQs";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <main className="main">
      <Navbar />
      <Hero data={data.hero} />
      <HowItWorks data={data.howItWorks} />
      <WhyLoveUs data={data.whyLoveUs} />
      <FAQs data={data.faqs} />
    </main>
  );
}

export default App;
