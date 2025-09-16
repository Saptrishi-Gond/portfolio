import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Journey from '@/components/Journey';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import InteractiveCard from '@/components/InteractiveCard';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#1a1625] to-[#2d1b69] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#a855f7]/10 via-transparent to-[#2dd4bf]/10"></div>
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#a855f7]/20 to-[#2dd4bf]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#2dd4bf]/15 to-[#fbbf24]/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-[#fbbf24]/10 to-[#a855f7]/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        {/* Hero Section - Full Screen Landing */}
        <Hero />
        
        {/* Main Content Sections */}
        <main className="relative">
          <About />
          <Journey />
          <Projects />
          <Contact />
        </main>
        
        {/* Footer with CTA */}
        <Footer />
      </div>
    </div>
  );
};

export default Index;