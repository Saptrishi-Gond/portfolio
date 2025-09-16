import { Button } from '@/components/ui/button';
import InteractiveCard from './InteractiveCard';
import { handleEmailAction } from '@/hooks/useToast';
import { 
  Users,
  Mail,
  Star,
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
  Phone
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-16 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-accent/10 to-orange/10 rounded-full blur-3xl animate-float"></div>
      </div>
      
      <div className="container mx-auto container-padding relative z-10">
        {/* Main CTA Section */}
        <div className="text-center mb-12">
          <InteractiveCard delay={0.2}>
            <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto relative overflow-hidden">
              {/* Decorative Numbers */}
              <div className="absolute bottom-4 left-4 opacity-10 select-none pointer-events-none">
                <span className="text-4xl sm:text-5xl font-black text-accent font-mono tracking-wider transform -rotate-12">
                  001752
                </span>
              </div>
              <div className="absolute bottom-4 right-4 opacity-10 select-none pointer-events-none">
                <span className="text-4xl sm:text-5xl font-black text-orange font-mono tracking-wider transform rotate-12">
                  1804
                </span>
              </div>
              
              <div className="flex justify-center mb-4">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Ready to Start Your Next Project?
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Let's transform your ideas into exceptional digital experiences that make an impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="btn-gradient px-6 py-3 text-base font-semibold hover:scale-105 transition-transform duration-300"
                  onClick={() => handleEmailAction('saptrishigond@gmail.com')}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Start Collaboration
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  className="btn-outline px-6 py-3 text-base font-semibold hover:scale-105 transition-transform duration-300"
                  onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Star className="h-4 w-4 mr-2" />
                  View My Work
                </Button>
              </div>
            </div>
          </InteractiveCard>
        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold text-foreground mb-4">Contact</h4>
            <div className="space-y-3">
              <a 
                onClick={() => handleEmailAction('saptrishigond@gmail.com')}
                className="flex items-center justify-center md:justify-start space-x-3 text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm">saptrishigond@gmail.com</span>
              </a>
              <div className="flex items-center justify-center md:justify-start space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-sm">+91 9097668838</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-orange" />
                <span className="text-sm">Patna, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-bold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: 'About', target: '#about' },
                { label: 'Projects', target: '#projects' },
                { label: 'Journey', target: '#journey' },
                { label: 'Contact', target: '#contact' }
              ].map((link, index) => (
                <button
                  key={index}
                  onClick={() => document.querySelector(link.target)?.scrollIntoView({ behavior: 'smooth' })}
                  className="block w-full text-sm text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-bold text-foreground mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end space-x-4">
              <Button
                variant="outline"
                size="icon"
                className="w-10 h-10 rounded-xl hover:scale-110 transition-transform duration-300"
                onClick={() => window.open('https://github.com/Saptrishi-Gond', '_blank')}
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="w-10 h-10 rounded-xl hover:scale-110 transition-transform duration-300"
                onClick={() => window.open('https://www.linkedin.com/in/saptrishi-gond-447105253/', '_blank')}
              >
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Saptrishi Gond. All rights reserved. Built with React & TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;