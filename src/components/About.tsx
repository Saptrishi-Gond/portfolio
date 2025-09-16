import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Code2, 
  Palette, 
  Zap, 
  Users, 
  Lightbulb, 
  Target,
  Heart,
  Coffee,
  Download,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import profileImage from '@/assets/saptrishi-profile.jpg';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
    { category: 'Backend & Database', items: ['Core Java', 'SQL', 'PHP'] },
    { category: 'Tools & Design', items: ['Git/GitHub', 'UI/UX Basics'] }
  ];

  const services = [
    'Custom Web Development',
    'Database Design', 
    'E-commerce Solutions',
    'Learning Management Systems',
    'UI/UX Implementation',
    'API Development',
    'System Integration'
  ];

  const projects = [
    {
      title: 'Learning Management System (LearnX)',
      period: '02/2025 - 03/2025',
      description: 'Developed the frontend including course pages, authentication, and dashboards.',
      tech: ['React.js', 'HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'E-Commerce Website',
      description: 'Designed the entire frontend including cart and product UI.',
      tech: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'Domain Generator Platform',
      description: 'Developed frontend with domain generation, user authentication, and pricing features.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase']
    },
    {
      title: 'Zoo Management System',
      description: 'A comprehensive system for managing zoo operations.',
      tech: ['PHP', 'HTML', 'CSS', 'JavaScript']
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img 
                src={profileImage} 
                alt="Saptrishi Gond - Full Stack Web Developer" 
                className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 shadow-lg"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            SAPTRISHI GOND
          </h2>
          <h3 className="text-2xl text-primary mb-6">Full Stack Web Developer</h3>
          <div className="flex flex-wrap justify-center gap-6 text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Patna</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>saptrishigond@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>9097668838</span>
            </div>
          </div>
          <Button 
            onClick={() => window.open('/resume.pdf', '_blank')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Resume
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Story */}
          <div className="space-y-6 animate-slide-up">
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-primary/20 text-primary mr-4">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">My Story</h3>
              </div>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Passionate and creative BCA graduate with a strong focus on frontend development 
                  and user-centric design. Skilled in React.js, HTML, CSS, and JavaScript, with 
                  hands-on experience building real-world web applications.
                </p>
                
                <p>
                  Dedicated to continuously learning and growing as a full-stack developer. 
                  I have completed internships in both full-stack development and game development, 
                  where I built web applications using MERN Stack and created engaging games.
                </p>
                
                <p>
                  My experience includes developing comprehensive systems like Learning Management 
                  platforms, E-commerce websites, and Domain Generator platforms. I believe in 
                  creating solutions that not only work efficiently but also provide excellent 
                  user experiences.
                </p>
              </div>

              <div className="flex items-center mt-6 pt-6 border-t border-border">
                <Coffee className="h-5 w-5 text-primary mr-2" />
                <span className="text-sm text-muted-foreground">
                  Passionate about web development and continuous learning
                </span>
              </div>
            </Card>

            {/* Services Offered */}
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-accent/20 text-accent mr-4">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Services Offered</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-300 flex items-center"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Skills & Expertise */}
          <div className="space-y-6 animate-fade-in-delay">
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-accent/20 text-accent mr-4">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Skills & Expertise</h3>
              </div>

              <div className="space-y-6">
                {skills.map((skillGroup, index) => (
                  <div key={index} className="space-y-3">
                    <h4 className="font-semibold text-foreground text-lg">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-300"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Projects */}
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-primary/20 text-primary mr-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Personal Projects</h3>
              </div>

              <div className="space-y-6">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-foreground">{project.title}</h4>
                      {project.period && (
                        <span className="text-sm text-muted-foreground">{project.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-primary/10 text-primary border-primary/20"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;