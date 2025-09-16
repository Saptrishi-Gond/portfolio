import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles, Crown } from 'lucide-react';
import { gsap } from 'gsap';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'journey', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', icon: '🏠' },
    { label: 'About', href: '#about', icon: '👨‍💻' },
    { label: 'Journey', href: '#journey', icon: '✨' },
    { label: 'Projects', href: '#projects', icon: '💎' },
    { label: 'Contact', href: '#contact', icon: '📧' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
      
      // Add subtle animation
      gsap.fromTo(element, 
        { scale: 0.98, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power2.out" }
      );
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-morphism border-b border-white/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Personal Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => scrollToSection('#home')}>
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-500 group-hover:scale-110 overflow-hidden">
                <img 
                  src="/logo.svg" 
                  alt="Saptrishi Gond Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-gold animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                Saptrishi
              </span>
              <div className="text-xs text-muted-foreground font-medium tracking-wider">
                PORTFOLIO
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative px-6 py-3 text-sm font-medium rounded-2xl transition-all duration-500 group hover:scale-105 ${
                    isActive 
                      ? 'text-primary shadow-glow bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40' 
                      : 'text-foreground hover:text-primary hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <span className="text-lg transition-transform duration-300 group-hover:scale-110">{item.icon}</span>
                    <span className="font-semibold">{item.label}</span>
                  </span>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm" />
                  
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
            
            <div className="ml-8 pl-6 border-l border-white/20">
              <Button 
                className="btn-gradient hover:scale-105 transition-transform duration-300"
                onClick={() => scrollToSection('#contact')}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Let's Connect
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative w-14 h-14 glass-morphism hover:bg-white/20 transition-all duration-500 hover:scale-110 group"
            >
              <div className="relative">
                {isMobileMenuOpen ? (
                  <X className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-90" />
                ) : (
                  <Menu className="h-7 w-7 text-foreground group-hover:text-primary transition-colors duration-300" />
                )}
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden animate-slide-up">
            <div className="mx-6 mt-6 mb-8 glass-morphism p-8 space-y-6">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className={`flex items-center space-x-4 w-full p-5 text-left rounded-2xl transition-all duration-500 hover:scale-105 ${
                      isActive
                        ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/40 shadow-glow'
                        : 'hover:bg-white/10 text-foreground hover:text-primary'
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-semibold text-lg">{item.label}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                    )}
                  </button>
                );
              })}
              
              <div className="pt-6 border-t border-white/20">
                <Button 
                  className="btn-gradient w-full py-4 text-lg hover:scale-105 transition-transform duration-300"
                  onClick={() => {
                    scrollToSection('#contact');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Sparkles className="h-5 w-5 mr-3" />
                  Let's Connect
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;