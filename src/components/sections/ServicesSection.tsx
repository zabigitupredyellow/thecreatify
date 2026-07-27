import { motion } from "framer-motion";
import { 
  Globe, 
  Palette, 
  Code2, 
  PenTool,
  Search,
  FileText,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom websites and web applications built with React, Next.js, and modern frameworks.",
    color: "from-primary to-gold-dark",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "End-to-end solutions with robust backends, APIs, and scalable architectures.",
    color: "from-secondary to-purple-light",
  },
  {
    icon: Sparkles,
    title: "E-Commerce Solutions",
    description: "Powerful online stores with payment integration, inventory management, and analytics.",
    color: "from-accent to-rose",
  },
  {
    icon: PenTool,
    title: "Custom Web Apps",
    description: "Tailored applications including dashboards, portals, and SaaS platforms.",
    color: "from-cyan to-emerald",
  },
  {
    icon: Search,
    title: "API Development",
    description: "RESTful and GraphQL APIs that power your applications with seamless integrations.",
    color: "from-gold-light to-primary",
  },
  {
    icon: FileText,
    title: "CMS Development",
    description: "Custom content management systems and headless CMS implementations.",
    color: "from-purple to-secondary",
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 grid-pattern opacity-5" />
      
      {/* Decorative Orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 right-[5%] w-80 h-80 bg-primary/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 12, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 left-[5%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-block">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions tailored to elevate your brand and 
            drive business growth in the modern landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card h-full p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Link */}
                <Link 
                  to="/services" 
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link to="/services">
            <button className="btn-primary group">
              View All Services
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
