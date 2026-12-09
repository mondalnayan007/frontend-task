import HeroSection from "./Components/Home/Hero/HeroSection";
import Navbar from "./Components/Home/Navbar/Navbar";


function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6">
        <HeroSection></HeroSection>
      </main>
    </div>
  );
}

export default App;