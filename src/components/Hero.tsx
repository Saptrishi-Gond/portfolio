import { Button } from '@/components/ui/button';
import { ChevronDown, Download, Mail, Github, Linkedin, ArrowRight, Code, Briefcase, User, Star, Award } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import profilePhoto from '@/assets/saptrishi-profile.jpg';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const titles = ['Full Stack Developer', 'Frontend Specialist', 'React Developer', 'UI/UX Enthusiast'];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Typing animation
  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex < currentTitle.length) {
          setDisplayedText(prev => prev + currentTitle[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayedText(prev => prev.slice(0, -1));
          setCurrentIndex(prev => prev - 1);
        } else {
          setIsDeleting(false);
          setCurrentTitleIndex(prev => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [currentIndex, currentTitleIndex, isDeleting, titles]);

  // GSAP animations
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    if (titleRef.current) {
      const children = titleRef.current.children;
      gsap.set(children, { y: 50, opacity: 0 });
      tl.to(children, { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" });
    }
    if (subtitleRef.current) {
      gsap.set(subtitleRef.current, { y: 30, opacity: 0 });
      tl.to(subtitleRef.current, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.4");
    }
    if (ctaRef.current) {
      const buttons = ctaRef.current.children;
      gsap.set(buttons, { y: 20, opacity: 0 });
      tl.to(buttons, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }, "-=0.3");
    }
    if (profileRef.current) {
      gsap.set(profileRef.current, { scale: 0.8, opacity: 0 });
      tl.to(profileRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6");
    }
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0a1a] via-[#1a1625] to-[#2d1b69] relative overflow-hidden"
    >
      {/* Dark Background Pattern */}
      <div className="absolute inset-0">
        {/* Main gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#a855f7]/5 via-transparent to-[#2dd4bf]/5"></div>
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#a855f7]/20 to-[#2dd4bf]/15 rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#2dd4bf]/15 to-[#fbbf24]/20 rounded-full blur-3xl animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-[#fbbf24]/10 to-[#a855f7]/15 rounded-full blur-2xl animate-pulse opacity-70"></div>
        
        {/* Accent elements */}
        <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-[#a855f7]/8 to-transparent rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-gradient-to-r from-[#2dd4bf]/8 to-transparent rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #a855f7 1px, transparent 0)', backgroundSize: '50px 50px' }}></div>
      </div>

      <div className="container mx-auto container-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Available for opportunities
            </div>

            <h1 ref={titleRef} className="mb-6">
              <div className="text-2xl md:text-3xl text-muted-foreground font-medium mb-2">Hello, I'm</div>
              <div className="text-hero font-black text-foreground mb-4">Saptrishi Gond</div>
              <div className="text-2xl md:text-3xl font-semibold text-gradient min-h-[2.5rem]">
                {displayedText}<span className="animate-pulse text-primary">|</span>
              </div>
            </h1>

            <p ref={subtitleRef} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              BCA graduate specializing in modern web development. 
              Creating exceptional digital experiences with cutting-edge technologies and 
              <span className="text-accent font-semibold"> currently expanding into Data Analysis</span>.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button className="btn-gradient group" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                <Mail className="mr-2 h-5 w-5" />Get In Touch<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="btn-outline group" onClick={() => window.open('/resume.html', '_blank')}>
                <Download className="mr-2 h-5 w-5" />Download Resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start space-x-4">
              <a href="https://github.com/Saptrishi-Gond" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/saptrishi-gond-447105253/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-muted hover:bg-accent hover:text-accent-foreground rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Modern Profile Section */}
          <div ref={profileRef} className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Modern Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-orange rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute inset-2 bg-gradient-to-r from-primary to-accent rounded-3xl p-1">
                  <div className="w-full h-full rounded-3xl relative overflow-hidden">
                    {/* Your Real Photo */}
                    <img
                      src={profilePhoto}
                      alt="Saptrishi Gond - Full Stack Developer"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Elegant overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-accent/10" />
                    {/* Floating particles over photo */}
                    <div className="absolute inset-0 opacity-10">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div key={i} className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modern Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-accent to-orange rounded-2xl flex items-center justify-center shadow-lg animate-float">
                  <Code className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                  <Briefcase className="h-7 w-7 text-white" />
                </div>
                <div className="absolute top-1/4 -left-6 w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-2xl flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '0.5s' }}>
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div className="absolute bottom-1/4 -right-6 w-10 h-10 bg-gradient-to-r from-orange to-accent rounded-2xl flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '1.5s' }}>
                  <Award className="h-5 w-5 text-white" />
                </div>
              </div>

              {/* Stats */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">3+</div>
                  <div className="text-xs text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">10+</div>
                  <div className="text-xs text-muted-foreground">Projects Done</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">100%</div>
                  <div className="text-xs text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <button onClick={scrollToAbout} className="w-12 h-12 bg-muted hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all duration-300 group">
            <ChevronDown className="h-5 w-5 group-hover:animate-pulse" />
          </button>
          <p className="text-xs text-muted-foreground mt-2 text-center">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;