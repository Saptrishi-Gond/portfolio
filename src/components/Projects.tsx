import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import InteractiveCard from './InteractiveCard';
import { 
  Folder,
  FolderOpen,
  Star,
  CheckCircle,
  ExternalLink,
  Github,
  Code2,
  Palette,
  Database,
  Rocket,
  Award,
  TrendingUp,
  Users,
  Zap,
  Mail
} from 'lucide-react';
import { gsap } from 'gsap';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: 'web' | 'app' | 'system' | 'platform';
  status: 'completed' | 'in-progress' | 'featured';
  period: string;
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Learning Management System (LearnX)',
    description: 'A comprehensive learning management system with modern UI, course management, student dashboards, and interactive learning features.',
    tech: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    category: 'platform',
    status: 'featured',
    period: 'Feb 2025 - Mar 2025',
    features: [
      'Responsive course management interface',
      'Student authentication & dashboards',
      'Interactive course content delivery',
      'Progress tracking & analytics'
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/saptrishigond'
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with shopping cart, payment integration, product catalog, and responsive admin panel.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'web',
    status: 'completed',
    period: 'Portfolio Project',
    features: [
      'Dynamic product catalog',
      'Shopping cart functionality',
      'Responsive user interface',
      'Admin management system'
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/saptrishigond'
  },
  {
    id: 3,
    title: 'Domain Generator Platform',
    description: 'AI-powered domain name generator with real-time availability checking, user authentication, and dynamic pricing features.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    category: 'platform',
    status: 'in-progress',
    period: 'Recent Project',
    features: [
      'AI-powered domain suggestions',
      'Real-time availability checking',
      'User authentication system',
      'Dynamic pricing engine'
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/saptrishigond'
  },
  {
    id: 4,
    title: 'Zoo Management System',
    description: 'Comprehensive system for managing zoo operations including visitor management, animal records, and staff scheduling.',
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    category: 'system',
    status: 'completed',
    period: 'Academic Project',
    features: [
      'Visitor management system',
      'Animal records & tracking',
      'Staff scheduling & management',
      'Comprehensive reporting'
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/saptrishigond'
  }
];

const getCategoryStyles = (category: string) => {
  switch (category) {
    case 'platform':
      return {
        icon: <Rocket className="h-5 w-5" />,
        gradient: 'from-primary to-accent',
        bgColor: 'bg-primary/10',
        borderColor: 'border-primary/30'
      };
    case 'web':
      return {
        icon: <Code2 className="h-5 w-5" />,
        gradient: 'from-accent to-orange',
        bgColor: 'bg-accent/10',
        borderColor: 'border-accent/30'
      };
    case 'system':
      return {
        icon: <Database className="h-5 w-5" />,
        gradient: 'from-orange to-primary',
        bgColor: 'bg-orange/10',
        borderColor: 'border-orange/30'
      };
    case 'app':
      return {
        icon: <Palette className="h-5 w-5" />,
        gradient: 'from-primary to-orange',
        bgColor: 'bg-primary/10',
        borderColor: 'border-primary/30'
      };
    default:
      return {
        icon: <Star className="h-5 w-5" />,
        gradient: 'from-primary to-accent',
        bgColor: 'bg-primary/10',
        borderColor: 'border-primary/30'
      };
  }
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'featured':
      return {
        label: 'FEATURED',
        className: 'bg-primary/20 text-primary border border-primary/30'
      };
    case 'completed':
      return {
        label: 'COMPLETED',
        className: 'bg-green-500/20 text-green-600 border border-green-500/30'
      };
    case 'in-progress':
      return {
        label: 'IN PROGRESS',
        className: 'bg-blue-500/20 text-blue-600 border border-blue-500/30'
      };
    default:
      return {
        label: 'PROJECT',
        className: 'bg-muted text-muted-foreground border border-border'
      };
  }
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const categories = [
    { key: 'all', label: 'All Projects', icon: <Star className="h-4 w-4" /> },
    { key: 'platform', label: 'Platforms', icon: <Rocket className="h-4 w-4" /> },
    { key: 'web', label: 'Web Apps', icon: <Code2 className="h-4 w-4" /> },
    { key: 'system', label: 'Systems', icon: <Database className="h-4 w-4" /> }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = parseInt(entry.target.getAttribute('data-project-id') || '0');
            setVisibleProjects(prev => [...prev, projectId].filter((id, index, arr) => arr.indexOf(id) === index));
          }
        });
      },
      { threshold: 0.2 }
    );

    const projectElements = document.querySelectorAll('[data-project-id]');
    projectElements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, [filteredProjects]);

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 left-20 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-gradient-to-br from-accent/10 to-orange/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '4s' }}></div>
      </div>
      
      <div className="container mx-auto container-padding relative z-10">
        {/* Modern Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-primary/10 text-primary rounded-full px-6 py-3 mb-8">
            <FolderOpen className="h-5 w-5 mr-3" />
            <span className="text-sm font-semibold tracking-wide">MY WORK</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight">
              Featured Projects
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            Showcasing innovative solutions with 
            <span className="text-foreground font-semibold"> modern design and cutting-edge technology</span>
          </p>
          
          <div className="flex justify-center mb-12">
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-orange rounded-full"></div>
          </div>

          {/* Modern Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`group relative px-5 py-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.key
                    ? 'border-primary bg-primary/10 text-primary shadow-lg'
                    : 'border-border bg-muted hover:bg-primary/5 text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center space-x-2 relative z-10">
                  {category.icon}
                  <span className="font-medium text-sm">{category.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Modern Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {filteredProjects.map((project, index) => {
            const categoryStyles = getCategoryStyles(project.category);
            const statusStyles = getStatusStyles(project.status);
            const isVisible = visibleProjects.includes(project.id);

            return (
              <div
                key={project.id}
                data-project-id={project.id}
                className={`
                  transition-all duration-700 transform
                  ${isVisible 
                    ? 'animate-slide-in-up opacity-100' 
                    : 'opacity-0 translate-y-8'
                  }
                `}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <InteractiveCard delay={index * 0.2}>
                  <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 h-full group">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className={`${categoryStyles.bgColor} p-3 rounded-xl border ${categoryStyles.borderColor}`}>
                          <div className="text-foreground">
                            {categoryStyles.icon}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </h3>
                          <div className="text-sm text-muted-foreground font-medium">
                            {project.period}
                          </div>
                        </div>
                      </div>
                      
                      <div className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider ${statusStyles.className}`}>
                        {statusStyles.label}
                      </div>
                    </div>

                    {/* Project Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-foreground font-semibold mb-3 flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <div 
                            key={featureIndex}
                            className="flex items-center space-x-2 text-sm text-muted-foreground"
                          >
                            <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                            <span className="font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="text-foreground font-semibold mb-3 flex items-center text-sm">
                        <Code2 className="h-4 w-4 mr-2 text-accent" />
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <div
                            key={techIndex}
                            className="bg-muted px-3 py-1.5 rounded-lg text-xs font-medium text-foreground hover:bg-primary/10 transition-colors duration-300"
                          >
                            {tech}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                      <Button 
                        className="btn-gradient flex-1 hover:scale-105 transition-transform duration-300"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Project
                      </Button>
                      <Button 
                        variant="outline"
                        className="btn-outline hover:scale-105 transition-transform duration-300"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            );
          })}
        </div>

        {/* Modern Stats & CTA */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { number: '10+', label: 'Projects Completed', icon: <TrendingUp className="h-5 w-5" /> },
            { number: '4+', label: 'Technologies Mastered', icon: <Code2 className="h-5 w-5" /> },
            { number: '100%', label: 'Client Satisfaction', icon: <Users className="h-5 w-5" /> },
          ].map((stat, index) => (
            <InteractiveCard key={index} delay={index * 0.2}>
              <div className="bg-card border border-border rounded-2xl text-center p-6 hover:shadow-lg transition-all duration-300">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-primary">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-muted-foreground font-medium text-sm">{stat.label}</div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;