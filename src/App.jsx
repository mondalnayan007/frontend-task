import GrowthStatsSection from "./Components/Home/GrowSection/GrowthStatsSection";
import HeroSection from "./Components/Home/Hero/HeroSection";
import Navbar from "./Components/Home/Navbar/Navbar";


function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300">
      <Navbar />
     
     <HeroSection></HeroSection>
     <GrowthStatsSection></GrowthStatsSection>
      
    </div>
  );
}

export default App;