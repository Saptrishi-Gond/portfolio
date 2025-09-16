import { Button } from '@/components/ui/button';
import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroImage from '@/assets/hero-bg.jpg';
import profileAvatar from '@/assets/profile-avatar.jpg';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Digital Forge';
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-glow/30 rounded-full blur-lg animate-pulse-glow" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            <div className="animate-slide-up">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="block text-foreground text-shadow">Hi, I'm</span>
                <span className="block text-gradient text-shadow">Saptrishi</span>
                <span className="block text-foreground text-shadow">
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-2xl animate-fade-in-delay">
                Crafting exceptional digital experiences through innovative design and cutting-edge technology. 
                Where creativity meets code.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-delay" style={{ animationDelay: '0.6s' }}>
                <Button className="btn-hero group">
                  <Mail className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Let's Connect
                </Button>
                <Button className="btn-secondary group">
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download Resume
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start space-x-6 animate-fade-in-delay" style={{ animationDelay: '0.9s' }}>
                <a
                  href="#"
                  className="p-3 rounded-full bg-secondary hover:bg-primary hover:shadow-glow transition-all duration-300 hover:scale-110 group"
                >
                  <Github className="h-6 w-6 text-secondary-foreground group-hover:text-primary-foreground" />
                </a>
                <a
                  href="#"
                  className="p-3 rounded-full bg-secondary hover:bg-accent hover:shadow-accent-glow transition-all duration-300 hover:scale-110 group"
                >
                  <Linkedin className="h-6 w-6 text-secondary-foreground group-hover:text-accent-foreground" />
                </a>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:w-1/2 flex justify-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 animate-glow" />
              
              {/* Profile Image */}
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl animate-float">
                <img
                  src={profileAvatar}
                  alt="Saptrishi Profile"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Floating Tech Icons */}
              <div className="absolute -top-8 -right-8 w-16 h-16 bg-card rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                <span className="text-2xl">⚡</span>
              </div>
              <div className="absolute -bottom-4 -left-8 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '1s' }}>
                <span className="text-xl">🚀</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToAbout}
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors duration-300"
          >
            <ChevronDown className="h-6 w-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;