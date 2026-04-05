import GridBackground from '../components/GridBackground';
import Hero from '../components/Hero';
import AIAssistant from '../components/AIAssistant';
import Products from '../components/Products';
import FarmingTips from '../components/FarmingTips';
import Location from '../components/Location';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <GridBackground />
      <main className="relative z-10">
        <Hero />
        <AIAssistant />
        <Products />
        <FarmingTips />
        <Location />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Home;
