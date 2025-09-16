import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import InteractiveCard from './InteractiveCard';
import Toast from './Toast';
import { useToast, handleEmailAction } from '@/hooks/useToast';
import { 
  MessageCircle,
  Target,
  Star,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  User,
  Calendar,
  Github,
  Linkedin,
  FileText,
  Users,
  Award,
  ArrowRight
} from 'lucide-react';

interface ContactMethod {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
  gradient: string;
  hoverColor: string;
}

const Contact = () => {
  const { toasts, showToast, removeToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const contactMethods: ContactMethod[] = [
    {
      id: 'email',
      title: 'Email Me',
      subtitle: 'Direct Communication',
      description: 'Get in touch for project discussions and collaborations',
      icon: <Mail className="h-7 w-7" />,
      action: () => handleEmailAction('saptrishigond@gmail.com', undefined, undefined, showToast),
      gradient: 'from-primary to-accent',
      hoverColor: 'hover:text-primary'
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      subtitle: 'Network',
      description: 'Connect with me for collaboration opportunities',
      icon: <Linkedin className="h-7 w-7" />,
      action: () => window.open('https://www.linkedin.com/in/saptrishi-gond-447105253/', '_blank'),
      gradient: 'from-accent to-orange',
      hoverColor: 'hover:text-accent'
    },
    {
      id: 'github',
      title: 'GitHub',
      subtitle: 'Code Repository',
      description: 'Explore my projects and collaborate on code',
      icon: <Github className="h-7 w-7" />,
      action: () => window.open('https://github.com/Saptrishi-Gond', '_blank'),
      gradient: 'from-orange to-primary',
      hoverColor: 'hover:text-orange'
    }
  ];

  const quickInfo = [
    {
      icon: <MapPin className="h-5 w-5 text-primary" />,
      label: 'Location',
      value: 'Patna, India',
      description: 'Available for remote work worldwide'
    },
    {
      icon: <Calendar className="h-5 w-5 text-accent" />,
      label: 'Availability',
      value: 'Open to Work',
      description: 'Ready for new opportunities'
    },
    {
      icon: <MessageSquare className="h-5 w-5 text-orange" />,
      label: 'Response Time',
      value: '< 24 Hours',
      description: 'Quick and reliable replies'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailBody = `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`;
    handleEmailAction('saptrishigond@gmail.com', formData.subject, emailBody, showToast);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 left-20 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-gradient-to-br from-accent/10 to-orange/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '5s' }}></div>
      </div>
      
      <div className="container mx-auto container-padding relative z-10">
        {/* Modern Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-primary/10 text-primary rounded-full px-6 py-3 mb-8">
            <MessageCircle className="h-5 w-5 mr-3" />
            <span className="text-sm font-semibold tracking-wide">GET IN TOUCH</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight">
              Let's Work Together
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            Ready to bring your ideas to life? Let's discuss your project and create 
            <span className="text-foreground font-semibold"> something amazing together</span>
          </p>
          
          <div className="flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-orange rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Modern Contact Form */}
          <div>
            <InteractiveCard delay={0.2}>
              <div className="bg-card border border-border rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-primary/10 p-3 rounded-xl mr-4">
                    <Send className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">Send Message</h3>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">NAME *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                          placeholder="Your Name"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">EMAIL *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">SUBJECT *</label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="Project Discussion / Collaboration"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">MESSAGE *</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-4 h-4 w-4 text-muted-foreground" />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                        placeholder="Tell me about your project, goals, and how we can work together..."
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    className="btn-gradient w-full py-3 text-base font-semibold hover:scale-105 transition-all duration-300"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </form>
              </div>
            </InteractiveCard>
          </div>

          {/* Modern Contact Methods & Info */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <InteractiveCard key={method.id} delay={0.4 + index * 0.1}>
                  <div 
                    className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                    onClick={method.action}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`bg-primary/10 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`text-primary ${method.hoverColor} transition-colors duration-300`}>
                          {method.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                          {method.title}
                        </h4>
                        <div className="text-sm text-accent font-medium mb-1">
                          {method.subtitle}
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {method.description}
                        </p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowRight className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                  </div>
                </InteractiveCard>
              ))}
            </div>

            {/* Quick Info */}
            <InteractiveCard delay={0.8}>
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-5 w-5 text-accent mr-2" />
                  <h4 className="text-lg font-bold text-foreground">Quick Info</h4>
                </div>
                
                <div className="space-y-4">
                  {quickInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-muted p-2 rounded-lg">
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground font-medium">{info.label}</div>
                        <div className="text-base font-semibold text-foreground">{info.value}</div>
                        <div className="text-sm text-muted-foreground">{info.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </InteractiveCard>

            {/* Resume CTA */}
            <InteractiveCard delay={1.0}>
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-3">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-3">Resume</h4>
                <p className="text-muted-foreground mb-4 text-sm">
                  Download my detailed resume for technical specifications and project details
                </p>
                <Button 
                  variant="outline"
                  className="btn-outline w-full hover:scale-105 transition-transform duration-300"
                  onClick={() => window.open('/resume.html', '_blank')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </section>
  );
};

export default Contact;