import AdvantagesSection from "./Components/Home/AdvantagesSection/AdvantagesSection";
import AffiliateSection from "./Components/Home/AffiliateSection/AffiliateSection";
import BestSmmProvider from "./Components/Home/BestSmmProvider/BestSmmProvider";
import BlogSection from "./Components/Home/BlogSection/BlogSection";
import FaqSection from "./Components/Home/FaqSection/FaqSection";
import FooterSection from "./Components/Home/FooterSection/FooterSection";
import GrowthStatsSection from "./Components/Home/GrowSection/GrowthStatsSection";
import HeroSection from "./Components/Home/Hero/HeroSection";
import HowItWorksSection from "./Components/Home/HowItWorksSection/HowItWorksSection";
import KeyFeaturesSection from "./Components/Home/KeyFeaturesSection/KeyFeaturesSection";
import Navbar from "./Components/Home/Navbar/Navbar";
import PaymentGatewaysSection from "./Components/Home/PaymentGatewaysSection/PaymentGatewaysSection";
import PaymentMethodsSection from "./Components/Home/PaymentMethodsSection/PaymentMethodsSection";
import ServicesShowCase from "./Components/Home/ServicesShowCase/ServicesShowCase";
import StorySection from "./Components/Home/StorySection/StorySection";
import TestimonialSection from "./Components/Home/TestimonialSection/TestimonialSection";
import WhoCanBenefitSection from "./Components/Home/WhoCanBenefitSection/WhoCanBenefitSection";
import WhyChooseUsSection from "./Components/Home/WhyChooseUsSection/WhyChooseUsSection";



function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300">
      <Navbar />
     
     <HeroSection></HeroSection>
     <GrowthStatsSection></GrowthStatsSection>
     <ServicesShowCase></ServicesShowCase>
     <HowItWorksSection></HowItWorksSection>
     <PaymentMethodsSection></PaymentMethodsSection>
     <KeyFeaturesSection></KeyFeaturesSection>
     <StorySection></StorySection>
     <AdvantagesSection></AdvantagesSection>
     <WhoCanBenefitSection></WhoCanBenefitSection>
     <AffiliateSection></AffiliateSection>
     <WhyChooseUsSection></WhyChooseUsSection>
     <TestimonialSection></TestimonialSection>
     <BestSmmProvider></BestSmmProvider>
     <FaqSection></FaqSection>
     <BlogSection></BlogSection>
     <PaymentGatewaysSection></PaymentGatewaysSection>
     <FooterSection></FooterSection>
      
    </div>
  );
}

export default App;