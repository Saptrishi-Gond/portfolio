import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  GraduationCap, 
  Rocket, 
  Award, 
  Code, 
  Palette, 
  Users, 
  TrendingUp 
} from 'lucide-react';

interface JourneyStep {
  id: number;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  achievements: string[];
  type: 'education' | 'work' | 'milestone' | 'award';
}

const journeySteps: JourneyStep[] = [
  {
    id: 1,
    year: '2018',
    title: 'The Beginning',
    subtitle: 'Computer Science Foundation',
    description: 'Started my journey in computer science, discovering the power of code and design.',
    icon: <GraduationCap className="h-6 w-6" />,
    achievements: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Web Development Basics'],
    type: 'education'
  },
  {
    id: 2,
    year: '2019',
    title: 'First Steps',
    subtitle: 'Junior Developer',
    description: 'Landed my first role as a junior developer, learning industry best practices.',
    icon: <Code className="h-6 w-6" />,
    achievements: ['React.js Proficiency', 'Team Collaboration', 'Version Control Mastery'],
    type: 'work'
  },
  {
    id: 3,
    year: '2020',
    title: 'Design Meets Code',
    subtitle: 'Full Stack Developer',
    description: 'Expanded skills to include design thinking and full-stack development.',
    icon: <Palette className="h-6 w-6" />,
    achievements: ['UI/UX Design', 'Backend Development', 'Database Management'],
    type: 'work'
  },
  {
    id: 4,
    year: '2021',
    title: 'Leadership Role',
    subtitle: 'Senior Developer & Team Lead',
    description: 'Stepped into leadership, mentoring junior developers and architecting solutions.',
    icon: <Users className="h-6 w-6" />,
    achievements: ['Team Leadership', 'Project Architecture', 'Mentorship Program'],
    type: 'work'
  },
  {
    id: 5,
    year: '2022',
    title: 'Innovation Award',
    subtitle: 'Outstanding Project Recognition',
    description: 'Received recognition for innovative project that improved user experience by 40%.',
    icon: <Award className="h-6 w-6" />,
    achievements: ['40% UX Improvement', 'Innovation Award', 'Client Satisfaction'],
    type: 'award'
  },
  {
    id: 6,
    year: '2023',
    title: 'Digital Forge',
    subtitle: 'Entrepreneurial Venture',
    description: 'Founded Saptrishi Digital Forge, focusing on cutting-edge digital solutions.',
    icon: <Rocket className="h-6 w-6" />,
    achievements: ['Startup Launch', 'Client Portfolio Growth', 'Tech Innovation'],
    type: 'milestone'
  },
  {
    id: 7,
    year: '2024',
    title: 'Scaling Heights',
    subtitle: 'Growing Impact',
    description: 'Continuing to deliver exceptional digital experiences and growing the business.',
    icon: <TrendingUp className="h-6 w-6" />,
    achievements: ['Business Growth', 'Technology Leadership', 'Industry Recognition'],
    type: 'milestone'
  }
];

const getTypeStyles = (type: string) => {
  switch (type) {
    case 'education':
      return {
        cardClass: 'border-blue-500/30 bg-blue-500/5',
        iconClass: 'bg-blue-500/20 text-blue-400',
        badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      };
    case 'work':
      return {
        cardClass: 'border-primary/30 bg-primary/5',
        iconClass: 'bg-primary/20 text-primary',
        badgeClass: 'bg-primary/20 text-primary border-primary/30'
      };
    case 'award':
      return {
        cardClass: 'border-yellow-500/30 bg-yellow-500/5',
        iconClass: 'bg-yellow-500/20 text-yellow-400',
        badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
      };
    case 'milestone':
      return {
        cardClass: 'border-accent/30 bg-accent/5',
        iconClass: 'bg-accent/20 text-accent',
        badgeClass: 'bg-accent/20 text-accent border-accent/30'
      };
    default:
      return {
        cardClass: 'border-border/30 bg-card/5',
        iconClass: 'bg-muted/20 text-muted-foreground',
        badgeClass: 'bg-muted/20 text-muted-foreground border-border/30'
      };
  }
};

const Journey = () => {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepId = parseInt(entry.target.getAttribute('data-step-id') || '0');
            setVisibleSteps(prev => [...prev, stepId].filter((id, index, arr) => arr.indexOf(id) === index));
          }
        });
      },
      { threshold: 0.3 }
    );

    const stepElements = document.querySelectorAll('[data-step-id]');
    stepElements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <section id="journey" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-6">
            My Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From curious beginner to experienced professional, here's the path that shaped my expertise 
            in creating exceptional digital experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-accent to-primary opacity-30" />

          {/* Journey Steps */}
          <div className="space-y-16">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleSteps.includes(step.id);
              const styles = getTypeStyles(step.type);

              return (
                <div
                  key={step.id}
                  data-step-id={step.id}
                  className={`relative flex items-center ${
                    isEven ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div
                      className={`
                        w-16 h-16 rounded-full flex items-center justify-center
                        ${styles.iconClass} border-2 border-background shadow-lg
                        transition-all duration-500 hover:scale-110
                        ${isVisible ? 'animate-pulse-glow' : ''}
                      `}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div
                    className={`
                      w-full lg:w-5/12 transition-all duration-700 transform
                      ${isVisible 
                        ? isEven 
                          ? 'animate-slide-in-left' 
                          : 'animate-slide-in-right'
                        : 'opacity-0 translate-x-8'
                      }
                    `}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <Card className={`card-glass ${styles.cardClass} p-6 hover:shadow-xl transition-all duration-300`}>
                      {/* Year Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className={styles.badgeClass}>
                          {step.year}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {step.type}
                        </Badge>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <h4 className="text-lg font-semibold text-primary mb-3">
                        {step.subtitle}
                      </h4>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <h5 className="font-semibold text-foreground">Key Achievements:</h5>
                        <ul className="space-y-1">
                          {step.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className={`
                                flex items-center text-sm text-muted-foreground
                                transition-all duration-300
                                ${isVisible ? 'animate-fade-in-delay' : 'opacity-0'}
                              `}
                              style={{ animationDelay: `${(index * 200) + (i * 100)}ms` }}
                            >
                              <div className="w-2 h-2 rounded-full bg-primary mr-3 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: '50+', label: 'Projects Completed', icon: <Briefcase className="h-6 w-6" /> },
            { number: '6+', label: 'Years Experience', icon: <TrendingUp className="h-6 w-6" /> },
            { number: '25+', label: 'Happy Clients', icon: <Users className="h-6 w-6" /> },
            { number: '15+', label: 'Technologies Mastered', icon: <Code className="h-6 w-6" /> },
          ].map((stat, index) => (
            <Card
              key={index}
              className="card-glass text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-primary/20 text-primary">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;