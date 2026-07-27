import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Brain, 
  Bot, 
  Workflow, 
  Cpu, 
  BarChart3, 
  MessageSquare, 
  FileText, 
  Mail, 
  Calendar,
  ArrowRight,
  Check,
  Sparkles,
  Phone,
  AtSign,
  Rocket,
  Target,
  Shield,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";
import { useContactInfo } from "@/hooks/useContactInfo";

// Import images
import heroImage from "@/assets/ai-automation-hero.jpg";
import chatbotImage from "@/assets/ai-chatbot.jpg";
import workflowImage from "@/assets/workflow-automation.jpg";

const automationServices = [
  {
    icon: Bot,
    title: "AI Chatbots & Assistants",
    description: "Custom-built chatbots powered by GPT-4, Claude, or custom models. Handle customer support, sales, and engagement 24/7.",
    features: ["Natural Language Processing", "Multi-language Support", "CRM Integration", "Analytics Dashboard"],
    image: chatbotImage,
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks and streamline your business processes with intelligent automation solutions.",
    features: ["Process Mapping", "Task Automation", "Error Handling", "Real-time Monitoring"],
    image: workflowImage,
  },
  {
    icon: FileText,
    title: "Document Processing",
    description: "AI-powered document extraction, classification, and processing. Transform unstructured data into actionable insights.",
    features: ["OCR Technology", "Data Extraction", "Auto-Classification", "Validation Rules"],
  },
  {
    icon: Mail,
    title: "Email & Communication",
    description: "Intelligent email sorting, auto-responses, and communication workflow automation.",
    features: ["Smart Filtering", "Auto-Responses", "Priority Detection", "Lead Scoring"],
  },
  {
    icon: Calendar,
    title: "Scheduling Automation",
    description: "AI-powered scheduling systems that optimize appointments, resources, and team availability.",
    features: ["Smart Scheduling", "Conflict Resolution", "Calendar Sync", "Automated Reminders"],
  },
  {
    icon: BarChart3,
    title: "Data Analytics & Insights",
    description: "Transform raw data into actionable insights with AI-powered analytics and reporting.",
    features: ["Predictive Analytics", "Custom Dashboards", "Automated Reports", "Trend Detection"],
  },
];

const benefits = [
  { icon: Zap, value: "40+", label: "Hours Saved Weekly" },
  { icon: Shield, value: "85%", label: "Error Reduction" },
  { icon: Rocket, value: "3x", label: "Productivity Boost" },
  { icon: Target, value: "24/7", label: "Automated Operations" },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We analyze your current workflows, identify bottlenecks, and understand your automation goals.",
  },
  {
    step: "02",
    title: "Design",
    description: "Our team designs custom automation solutions tailored to your specific business needs.",
  },
  {
    step: "03",
    title: "Develop",
    description: "We build and integrate AI-powered automation tools with your existing systems.",
  },
  {
    step: "04",
    title: "Deploy & Optimize",
    description: "Launch automation workflows and continuously optimize for maximum efficiency.",
  },
];

const whyChooseUs = [
  {
    title: "Expert Team",
    description: "3+ years of experience in AI and automation solutions",
  },
  {
    title: "Custom Solutions",
    description: "Tailored automation strategies for your unique needs",
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock assistance for your automation systems",
  },
  {
    title: "Proven Results",
    description: "50+ successful automation projects delivered",
  },
];

const AIAutomation = () => {
  const { data: contactInfo } = useContactInfo();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero with Image */}
        <section className="relative overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="AI Automation" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10 py-24 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-mono text-sm text-primary">AI-Powered Solutions</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
                Automate Your Business
                <br />
                <span className="text-primary glow-text">With AI Power</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                Transform your operations with intelligent automation. Save time, reduce errors, 
                and scale your business with cutting-edge AI solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link to="/contact">
                  <Button variant="glow" size="lg" className="group text-lg px-8 py-6">
                    Get Free Consultation
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  <Brain className="h-5 w-5" />
                  See How It Works
                </Button>
              </div>

              {/* Contact Info */}
              {contactInfo && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                  <a 
                    href={`tel:${contactInfo.phone}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="font-mono">{contactInfo.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <AtSign className="h-5 w-5 text-primary" />
                    <span className="font-mono">{contactInfo.email}</span>
                  </a>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Benefits Stats with Icons */}
        <section className="py-16 border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-1">
                    {benefit.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{benefit.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Services Grid with Images */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// AUTOMATION SERVICES"}
              </span>
              <h2 className="section-heading mb-4">
                What We <span className="text-primary">Automate</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From customer service to data processing, we automate it all with intelligent AI solutions.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {automationServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="glow" className="h-full group hover:border-primary/50 transition-all overflow-hidden">
                    {service.image && (
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      </div>
                    )}
                    <CardContent className={`p-8 ${!service.image ? 'pt-8' : 'pt-4'}`}>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${service.image ? '-mt-12 relative z-10 border-4 border-card' : ''}`}>
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="font-mono text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="h-4 w-4 text-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// WHY UNIQUEWEB"}
              </span>
              <h2 className="section-heading mb-4">
                Why Choose <span className="text-primary">Us</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="terminal" className="h-full text-center p-6 hover:border-primary/50 transition-all">
                    <CardContent className="p-0">
                      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-mono text-lg font-semibold mb-2 text-primary">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// OUR PROCESS"}
              </span>
              <h2 className="section-heading">
                How We <span className="text-primary">Work</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <Card variant="terminal" className="h-full group hover:border-primary/50 transition-all">
                    <CardContent className="p-6">
                      <div className="font-mono text-5xl font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition-colors">
                        {step.step}
                      </div>
                      <h3 className="font-mono text-lg font-semibold mb-2 text-primary">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="h-8 w-8 text-primary/30" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm p-12 lg:p-16 glow-border relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                <div className="relative z-10">
                  <Cpu className="h-20 w-20 text-primary mx-auto mb-8" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to <span className="text-primary glow-text">Automate?</span>
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-lg">
                    Let's discuss how AI automation can transform your business. 
                    Schedule a free consultation with our experts.
                  </p>
                  
                  {contactInfo && (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                      <a 
                        href={`tel:${contactInfo.phone}`}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors"
                      >
                        <Phone className="h-5 w-5 text-primary" />
                        <span className="font-mono text-foreground">{contactInfo.phone}</span>
                      </a>
                      <a 
                        href={`mailto:${contactInfo.email}`}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors"
                      >
                        <AtSign className="h-5 w-5 text-primary" />
                        <span className="font-mono text-foreground">{contactInfo.email}</span>
                      </a>
                    </div>
                  )}
                  
                  <Link to="/contact">
                    <Button variant="glow" size="lg" className="group text-lg px-10 py-6">
                      Start Free Consultation
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AIAutomation;
