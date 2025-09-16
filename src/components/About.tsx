import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InteractiveCard from './InteractiveCard';
import { handleEmailAction } from '@/hooks/useToast';
import { 
  User,
  Target,
  Star,
  Award,
  Download,
  MapPin,
  Mail,
  Phone,
  Code2,
  Palette,
  Database,
  Monitor,
  Briefcase,
  GraduationCap,
  Github,
  Linkedin
} from 'lucide-react';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
    { category: 'Backend & Database', items: ['Core Java', 'SQL', 'PHP'] },
    { category: 'Tools & Design', items: ['Git/GitHub', 'UI/UX Basics'] },
    { category: 'Currently Learning', items: ['Data Analysis', 'Python', 'Excel', 'AI Agents (Basic)'] }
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
    <section id="about" className="py-12 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 left-16 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-gradient-to-br from-accent/10 to-orange/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '4s' }}></div>
      </div>
      
      <div className="container mx-auto container-padding relative z-10">
        {/* Modern Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3">
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight">
              Expert Developer
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Creating innovative digital solutions with 
            <span className="text-primary font-semibold"> modern technologies and best practices</span>
          </p>
          
          <div className="mt-4 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-orange rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 items-start">
          {/* Personal Story */}
          <div className="lg:col-span-2 space-y-5">
            <InteractiveCard delay={0.2}>
              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-xl mr-4">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">My Journey</h3>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  </div>
                </div>
                
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    <span className="text-foreground font-semibold">Passionate BCA graduate</span> specializing in frontend development 
                    and creating exceptional digital experiences. With expertise in React.js, JavaScript, 
                    and modern web technologies, I transform complex ideas into beautiful, functional solutions.
                  </p>
                  
                  <p>
                    Through diverse internships in <span className="text-foreground font-semibold">full-stack development</span> and 
                    <span className="text-foreground font-semibold"> game development</span>, I've mastered the MERN Stack 
                    and created engaging interactive experiences that captivate users and drive results.
                  </p>
                  
                  <p>
                    <span className="text-accent font-semibold">Currently expanding my skillset</span> by learning 
                    <span className="text-foreground font-semibold"> Data Analysis</span> to combine my development expertise 
                    with data-driven insights and analytics capabilities.
                  </p>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-accent mr-2" />
                    <span className="text-sm text-foreground font-medium">
                      Always Learning, Always Growing
                    </span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <div className="w-2 h-2 bg-orange rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>
                </div>
              </div>
            </InteractiveCard>

            {/* Contact Info */}
            <InteractiveCard delay={0.4}>
              <div className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg transition-all duration-300">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="text-center group">
                    <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">LOCATION</span>
                    <div className="text-sm font-semibold text-foreground mt-1">Patna, India</div>
                  </div>
                  <div className="text-center group">
                    <div className="bg-accent/10 w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">EMAIL</span>
                    <a 
                      onClick={() => handleEmailAction('saptrishigond@gmail.com')}
                      className="text-sm font-semibold text-foreground mt-1 break-all hover:text-accent transition-colors duration-300 cursor-pointer"
                    >
                      saptrishigond@gmail.com
                    </a>
                  </div>
                  <div className="text-center group">
                    <div className="bg-orange/10 w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <Phone className="h-5 w-5 text-orange" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">PHONE</span>
                    <div className="text-sm font-semibold text-foreground mt-1">+91 9097668838</div>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </div>

          {/* Skills & Expertise */}
          <div className="space-y-6">
            <InteractiveCard delay={0.6}>
              <div className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-accent/10 p-3 rounded-xl mr-4">
                    <Code2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">Technical Skills</h3>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-primary rounded-full"></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Monitor className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-foreground">Frontend</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {skills.find(s => s.category === 'Frontend')?.items.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="bg-muted px-2.5 py-1.5 rounded-lg text-center group hover:bg-primary/10 transition-all duration-300"
                        >
                          <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                            {skill}
                          </span>
                        </div>
                      )) || []}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Database className="h-4 w-4 text-accent" />
                      <h4 className="font-semibold text-foreground">Backend</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {skills.find(s => s.category === 'Backend & Database')?.items.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="bg-muted px-2.5 py-1.5 rounded-lg text-center group hover:bg-accent/10 transition-all duration-300"
                        >
                          <span className="text-xs font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                            {skill}
                          </span>
                        </div>
                      )) || []}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Palette className="h-4 w-4 text-orange" />
                      <h4 className="font-semibold text-foreground">Tools</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {skills.find(s => s.category === 'Tools & Design')?.items.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="bg-muted px-2.5 py-1.5 rounded-lg text-center group hover:bg-orange/10 transition-all duration-300"
                        >
                          <span className="text-xs font-medium text-foreground group-hover:text-orange transition-colors duration-300">
                            {skill}
                          </span>
                        </div>
                      )) || []}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-accent animate-pulse" />
                      <h4 className="font-semibold text-foreground">Currently Learning</h4>
                      <div className="bg-accent/20 text-accent text-xs px-2 py-1 rounded-full font-medium">NEW</div>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {skills.find(s => s.category === 'Currently Learning')?.items.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="bg-accent/5 border border-accent/20 px-2.5 py-1.5 rounded-lg text-center group hover:bg-accent/10 transition-all duration-300"
                        >
                          <span className="text-xs font-medium text-accent group-hover:text-accent transition-colors duration-300">
                            {skill}
                          </span>
                        </div>
                      )) || []}
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            {/* Actions */}
            <InteractiveCard delay={0.8}>
              <div className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-3">
                  <Briefcase className="h-5 w-5 text-primary mr-2" />
                  <h4 className="text-base font-bold text-foreground">Let's Connect</h4>
                </div>
                
                <div className="space-y-2.5">
                  <Button 
                    onClick={() => window.open('/resume.html', '_blank')}
                    className="btn-gradient w-full py-2.5 text-sm font-medium hover:scale-105 transition-transform duration-300"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Resume
                  </Button>
                  <Button 
                    onClick={() => handleEmailAction('saptrishigond@gmail.com')}
                    variant="outline"
                    className="btn-outline w-full py-2.5 text-sm font-medium hover:scale-105 transition-transform duration-300"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email Me Direct
                  </Button>
                  
                  {/* Social Links */}
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      onClick={() => window.open('https://github.com/Saptrishi-Gond', '_blank')}
                      variant="outline"
                      size="sm"
                      className="flex-1 py-2 text-xs font-medium hover:scale-105 transition-transform duration-300 hover:bg-primary/10 hover:text-primary"
                    >
                      <Github className="h-3 w-3 mr-1" />
                      GitHub
                    </Button>
                    <Button 
                      onClick={() => window.open('https://www.linkedin.com/in/saptrishi-gond-447105253/', '_blank')}
                      variant="outline"
                      size="sm"
                      className="flex-1 py-2 text-xs font-medium hover:scale-105 transition-transform duration-300 hover:bg-accent/10 hover:text-accent"
                    >
                      <Linkedin className="h-3 w-3 mr-1" />
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;