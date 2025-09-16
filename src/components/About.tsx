import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code2, 
  Palette, 
  Zap, 
  Users, 
  Lightbulb, 
  Target,
  Heart,
  Coffee
} from 'lucide-react';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'] },
    { category: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'API Design'] },
    { category: 'Design', items: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping', 'Design Systems'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'CI/CD', 'Testing'] }
  ];

  const values = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.'
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: 'Design First',
      description: 'Believing that great user experience starts with thoughtful design and attention to detail.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and methodologies to deliver cutting-edge solutions.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaboration',
      description: 'Working closely with teams and clients to achieve shared goals and exceed expectations.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-6">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating digital experiences that make a difference. 
            Let me share my story and what drives me forward.
          </p>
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
                  Welcome to my digital forge! I'm Saptrishi, a passionate developer and designer 
                  who believes in the power of technology to transform ideas into reality. My journey 
                  began with a simple curiosity about how websites work, which quickly evolved into 
                  a deep passion for creating exceptional digital experiences.
                </p>
                
                <p>
                  Over the years, I've had the privilege of working on diverse projects, from 
                  sleek landing pages to complex web applications. Each project has taught me 
                  something new and reinforced my belief that great software is built at the 
                  intersection of beautiful design and robust engineering.
                </p>
                
                <p>
                  When I'm not coding, you'll find me exploring new design trends, contributing 
                  to open-source projects, or sharing knowledge with the developer community. 
                  I believe in continuous learning and the power of collaboration to push the 
                  boundaries of what's possible.
                </p>
              </div>

              <div className="flex items-center mt-6 pt-6 border-t border-border">
                <Coffee className="h-5 w-5 text-primary mr-2" />
                <span className="text-sm text-muted-foreground">
                  Fueled by coffee and driven by passion for excellence
                </span>
              </div>
            </Card>

            {/* Core Values */}
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-accent/20 text-accent mr-4">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">My Values</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                  >
                    <div className="flex items-center mb-3">
                      <div className="p-2 rounded-lg bg-primary/20 text-primary mr-3">
                        {value.icon}
                      </div>
                      <h4 className="font-semibold text-foreground">{value.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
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

            {/* Fun Facts */}
            <Card className="card-glass p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-primary/20 text-primary mr-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Fun Facts</h3>
              </div>

              <div className="space-y-4">
                {[
                  { icon: '🚀', text: 'Built my first website at age 16' },
                  { icon: '☕', text: 'Average 4 cups of coffee per coding session' },
                  { icon: '🌙', text: 'Night owl - most productive after 10 PM' },
                  { icon: '📚', text: 'Read 1-2 tech books per month' },
                  { icon: '🎮', text: 'Gaming enthusiast and UI/UX analyzer' },
                  { icon: '🌱', text: 'Always learning - currently exploring AI/ML' }
                ].map((fact, index) => (
                  <div
                    key={index}
                    className="flex items-center p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors duration-300"
                  >
                    <span className="text-2xl mr-4">{fact.icon}</span>
                    <span className="text-muted-foreground">{fact.text}</span>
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