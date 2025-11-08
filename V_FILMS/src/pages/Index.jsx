import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
