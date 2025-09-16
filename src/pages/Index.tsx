import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Journey from '@/components/Journey';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Journey />
      
      {/* Placeholder sections for future content */}
      <section id="projects" className="py-20 bg-gradient-to-b from-background to-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gradient mb-6">Projects</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Amazing projects showcase coming soon! Please provide your project images and links.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-glass p-8 rounded-xl">
                <div className="w-full h-48 bg-muted rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-muted-foreground">Project {i}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Project Title {i}</h3>
                <p className="text-muted-foreground">Project description will go here.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gradient mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Ready to start your next project? Let's create something amazing together.
          </p>
          <button className="btn-hero">
            Contact Me
          </button>
        </div>
      </section>
    </div>
  );
};

export default Index;