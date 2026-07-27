import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Monitor, 
  Code, 
  Smartphone, 
  ArrowRight, 
  Check, 
  Sparkles,
  Globe,
  ShoppingCart,
  Database,
  Zap,
  Layers,
  Server,
  Cloud,
  GitBranch
} from "lucide-react";
import { Link } from "react-router-dom";

// Import service images
import frontendDevImg from "@/assets/services/frontend-dev.jpg";
import fullstackDevImg from "@/assets/services/fullstack-dev.jpg";
import ecommerceImg from "@/assets/services/ecommerce.jpg";
import mobileAppImg from "@/assets/services/mobile-app.jpg";
import webDevBgImg from "@/assets/services/web-dev-bg.jpg";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive web applications built with React, Next.js, and cutting-edge technologies.",
    features: ["React & Next.js", "TypeScript", "Performance Optimization", "SEO Friendly"],
    popular: true,
    gradient: "gradient-lavender",
    image: frontendDevImg,
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    description: "End-to-end development from database architecture to polished user interfaces.",
    features: ["API Development", "Database Design", "Cloud Hosting", "DevOps"],
    popular: true,
    gradient: "gradient-mint",
    image: fullstackDevImg,
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description: "Custom online stores with seamless payment integration and inventory management.",
    features: ["Payment Gateway", "Product Catalog", "Order Management", "Analytics Dashboard"],
    popular: true,
    gradient: "gradient-peach",
    image: ecommerceImg,
  },
  {
    icon: Smartphone,
    title: "Progressive Web Apps",
    description: "PWAs that work offline and provide native app-like experiences on any device.",
    features: ["Offline Support", "Push Notifications", "App-like Feel", "Cross-Platform"],
    popular: false,
    gradient: "gradient-lavender",
    image: mobileAppImg,
  },
  {
    icon: Code,
    title: "Frontend Development",
    description: "Building fast, accessible websites with clean, maintainable TypeScript code.",
    features: ["React & Vue.js", "Component Libraries", "State Management", "Unit Testing"],
    popular: false,
    gradient: "gradient-mint",
    image: frontendDevImg,
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Robust server-side solutions with secure APIs and scalable database architecture.",
    features: ["Node.js & Python", "PostgreSQL & MongoDB", "REST & GraphQL", "Authentication"],
    popular: false,
    gradient: "gradient-peach",
    image: fullstackDevImg,
  },
  {
    icon: Server,
    title: "API Development",
    description: "Custom API development and integration with third-party services.",
    features: ["RESTful APIs", "GraphQL", "Webhooks", "OAuth 2.0"],
    popular: false,
    gradient: "gradient-lavender",
    image: fullstackDevImg,
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your website with modern techniques for lightning-fast load times.",
    features: ["Core Web Vitals", "Image Optimization", "CDN Setup", "Caching Strategies"],
    popular: false,
    gradient: "gradient-mint",
    image: webDevBgImg,
  },
  {
    icon: Monitor,
    title: "Web App Development",
    description: "Complex web applications with rich functionality and seamless user experience.",
    features: ["SaaS Platforms", "Admin Dashboards", "Real-time Features", "Integrations"],
    popular: false,
    gradient: "gradient-peach",
    image: frontendDevImg,
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Deploy and scale your applications with modern cloud infrastructure.",
    features: ["AWS & Vercel", "CI/CD Pipelines", "Auto-scaling", "Monitoring"],
    popular: false,
    gradient: "gradient-lavender",
    image: fullstackDevImg,
  },
  {
    icon: GitBranch,
    title: "DevOps Services",
    description: "Streamline your development workflow with modern DevOps practices.",
    features: ["Docker", "GitHub Actions", "Automated Testing", "Deployment"],
    popular: false,
    gradient: "gradient-mint",
    image: webDevBgImg,
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description: "Integrate AI-powered features into your web applications for smarter experiences.",
    features: ["Chatbots", "Content Generation", "Data Analysis", "Personalization"],
    popular: false,
    gradient: "gradient-peach",
    image: fullstackDevImg,
  },
];

const testimonials = [
  {
    quote: "The Creatify delivered an outstanding e-commerce platform that increased our sales by 150%. Their technical expertise is unmatched.",
    author: "Sarah Chen",
    role: "CEO, TechStart",
  },
  {
    quote: "Working with them was seamless. They understood our complex requirements and delivered a robust full-stack solution.",
    author: "Marcus Johnson",
    role: "Founder, GrowthLab",
  },
  {
    quote: "Our web app performance improved by 300% after their optimization work. Highly recommended for any development project!",
    author: "Emily Rodriguez",
    role: "CTO, CloudBase",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero with Background Image */}
        <section className="py-24 relative overflow-hidden">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${webDevBgImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
          
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-20 right-[10%] w-80 h-80 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 12, repeat: Infinity, delay: 1 }}
            className="absolute bottom-20 left-[5%] w-96 h-96 bg-secondary/15 rounded-full blur-3xl"
          />
          
          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="inline-block text-sm font-semibold text-primary mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                Our Services
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                Development
                <br />
                <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                End-to-end web development services tailored to 
                help your business thrive in the digital landscape.
              </p>
              <Link to="/contact">
                <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 group glow-primary">
                  Get a Free Quote
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full card-hover border-border/40 hover:border-primary/50 overflow-hidden group bg-card/80 backdrop-blur-sm">
                    {/* Image Header */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-transparent" />
                      {service.popular && (
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-primary text-primary-foreground text-xs font-semibold">Popular</Badge>
                        </div>
                      )}
                      <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl ${service.gradient} flex items-center justify-center border border-border/50 backdrop-blur-sm`}>
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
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

        {/* Testimonials */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block text-sm font-semibold text-primary mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                What Clients Say
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full border-border/40 bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="text-primary text-4xl mb-4">"</div>
                      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                        {testimonial.quote}
                      </p>
                      <div>
                        <p className="font-display font-semibold">{testimonial.author}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center mx-auto mb-8 glow-primary">
                <Sparkles className="h-10 w-10 text-primary-foreground" />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
                Ready to Start?
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Let's discuss your project and find the perfect solution for your needs.
                Free consultation, no obligations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 group glow-primary">
                    Start a Project
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/work">
                  <Button variant="outline" size="lg" className="rounded-full px-8 border-primary/50 hover:bg-primary/10">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
