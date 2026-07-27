import { motion } from "framer-motion";
import { Search, Palette, Code2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Research",
    description: "Deep dive into your business goals, target audience, and competitive landscape to create a strategic foundation.",
    color: "from-primary to-gold-light",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design",
    description: "Creating stunning visual concepts and interactive prototypes that bring your vision to life.",
    color: "from-secondary to-purple-light",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description: "Building robust, scalable solutions using cutting-edge technologies and best practices.",
    color: "from-accent to-rose",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description: "Deploying your project with care and providing ongoing support to ensure success.",
    color: "from-cyan to-emerald",
  },
];

export const ProcessSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 grid-pattern opacity-5" />
      
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-40 right-[5%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="section-label mb-6 inline-block">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A proven methodology that ensures quality, transparency, and 
            exceptional results for every project.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-[2px] bg-gradient-to-r from-border to-transparent z-0" />
              )}

              <div className="glass-card h-full p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative z-10">
                {/* Step Number */}
                <div className="text-6xl font-display font-bold text-muted/30 mb-4">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Ready to start your project?
          </p>
          <a href="/contact" className="btn-primary group inline-flex">
            Let's Talk
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
