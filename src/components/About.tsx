import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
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
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaDatabase, FaPhp, FaPython, FaGitAlt, FaFigma, FaGithub, FaNodeJs } from 'react-icons/fa';
import { SiMysql, SiMongodb, SiTailwindcss, SiTypescript } from 'react-icons/si';

const About = () => {
  // Skill data with icon and label and descriptions
  const skills = [
    {
      category: 'Frontend',
      items: [
        { 
          label: 'HTML', 
          icon: <FaHtml5 className="text-orange-500 w-6 h-6" />,
          description: 'Expert in semantic HTML and accessibility'
        },
        { 
          label: 'CSS', 
          icon: <FaCss3Alt className="text-blue-500 w-6 h-6" />,
          description: 'Advanced styling and responsive design'
        },
        { 
          label: 'JavaScript', 
          icon: <FaJs className="text-yellow-400 w-6 h-6" />,
          description: 'Strong ES6+ fundamentals and DOM manipulation'
        },
        { 
          label: 'React.js', 
          icon: <FaReact className="text-cyan-400 w-6 h-6" />,
          description: 'Component architecture and state management'
        },
        { 
          label: 'Tailwind CSS', 
          icon: <SiTailwindcss className="text-sky-400 w-6 h-6" />,
          description: 'Utility-first CSS and rapid UI development'
        },
        { 
          label: 'TypeScript', 
          icon: <SiTypescript className="text-blue-600 w-6 h-6" />,
          description: 'Type-safe development and interfaces'
        },
      ]
    },
    {
      category: 'Backend & Database',
      items: [
        { 
          label: 'Core Java', 
          icon: <FaJava className="text-red-500 w-6 h-6" />,
          description: 'Object-oriented programming and JVM'
        },
        { 
          label: 'PHP', 
          icon: <FaPhp className="text-indigo-400 w-6 h-6" />,
          description: 'Server-side scripting and web applications'
        },
        { 
          label: 'SQL', 
          icon: <SiMysql className="text-blue-400 w-6 h-6" />,
          description: 'Database design and optimization'
        },
        { 
          label: 'MongoDB', 
          icon: <SiMongodb className="text-green-500 w-6 h-6" />,
          description: 'NoSQL database and aggregation pipelines'
        },
        { 
          label: 'Node.js', 
          icon: <FaNodeJs className="text-green-600 w-6 h-6" />,
          description: 'Server-side JavaScript and API development'
        },
      ]
    },
    {
      category: 'Tools & Design',
      items: [
        { 
          label: 'Git', 
          icon: <FaGitAlt className="text-orange-600 w-6 h-6" />,
          description: 'Version control and collaboration'
        },
        { 
          label: 'GitHub', 
          icon: <FaGithub className="text-black dark:text-white w-6 h-6" />,
          description: 'Project management and CI/CD'
        },
        { 
          label: 'Figma', 
          icon: <FaFigma className="text-pink-500 w-6 h-6" />,
          description: 'UI design and prototyping'
        },
        { 
          label: 'UI/UX Basics', 
          icon: <Palette className="text-orange-400 w-6 h-6" />,
          description: 'User-centered design principles'
        },
        { 
          label: 'Excel', 
          icon: <span className="text-green-700 font-bold">Excel</span>,
          description: 'Data analysis and visualization'
        },
      ]
    },
    {
      category: 'Currently Learning',
      items: [
        { 
          label: 'Data Analysis', 
          icon: <FaDatabase className="text-blue-400 w-6 h-6" />,
          description: 'Statistical analysis and data visualization'
        },
        { 
          label: 'Python', 
          icon: <FaPython className="text-yellow-500 w-6 h-6" />,
          description: 'Data science and automation'
        },
        { 
          label: 'AI Agents', 
          icon: <Star className="text-accent w-6 h-6 animate-pulse" />,
          description: 'AI/ML fundamentals and applications'
        },
      ]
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
        {/* Header Section */}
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

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-5 items-start">
          {/* Left Column - Technical Skills */}
          <div className="space-y-5">
            <TooltipProvider>
              <InteractiveCard delay={0.2}>
                <div className="bg-card border border-border rounded-3xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="bg-accent/10 p-3 rounded-xl mr-4">
                      <Code2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">Technical Skills</h3>
                      <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-primary rounded-full"></div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {skills.map((category, idx) => (
                      <div key={idx} className="space-y-3">
                        <div className="flex items-center space-x-2">
                          {category.category === 'Frontend' && <Monitor className="h-4 w-4 text-primary" />}
                          {category.category === 'Backend & Database' && <Database className="h-4 w-4 text-accent" />}
                          {category.category === 'Tools & Design' && <Palette className="h-4 w-4 text-orange" />}
                          {category.category === 'Currently Learning' && <Star className="h-4 w-4 text-yellow-400" />}
                          <h4 className="font-semibold text-foreground">{category.category}</h4>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {category.items.map((skill, skillIdx) => (
                            <Tooltip key={skillIdx}>
                              <TooltipTrigger>
                                <div className="bg-muted px-3 py-2 rounded-xl text-center group hover:bg-primary/10 transition-all duration-300">
                                  <div className="flex items-center justify-center mb-1">
                                    {skill.icon}
                                  </div>
                                  <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                                    {skill.label}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-sm">{skill.description}</p>
                              </TooltipContent>
                            </Tooltip>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-2 mt-6 pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 py-2 text-xs font-medium hover:scale-105 transition-transform duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => window.open('https://github.com/Saptrishi-Gond', '_blank')}
                    >
                      <Github className="h-3 w-3 mr-1" />
                      GitHub
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 py-2 text-xs font-medium hover:scale-105 transition-transform duration-300 hover:bg-accent/10 hover:text-accent"
                      onClick={() => window.open('https://www.linkedin.com/in/saptrishi-gond/', '_blank')}
                    >
                      <Linkedin className="h-3 w-3 mr-1" />
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </InteractiveCard>
            </TooltipProvider>

          </div>

          {/* Right Column - Contact Info and Journey */}
          <div className="space-y-5">
            <InteractiveCard delay={0.4}>
              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="space-y-6">
                  <div className="text-center group">
                    <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">LOCATION</span>
                    <div className="text-base font-semibold text-foreground mt-1">Patna, India</div>
                  </div>
                  <div className="text-center group">
                    <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-7 w-7 text-accent" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">EMAIL</span>
                    <a 
                      onClick={() => handleEmailAction('saptrishigond@gmail.com')}
                      className="text-base font-semibold text-foreground mt-1 block hover:text-accent transition-colors duration-300 cursor-pointer"
                    >
                      saptrishigond@gmail.com
                    </a>
                  </div>
                  <div className="text-center group">
                    <div className="bg-orange/10 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <Phone className="h-7 w-7 text-orange" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider">PHONE</span>
                    <div className="text-base font-semibold text-foreground mt-1">+91 9097668838</div>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            {/* Journey Card */}
            <InteractiveCard delay={0.6}>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;