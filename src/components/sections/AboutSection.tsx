import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Terminal, Users, Award, Coffee } from "lucide-react";

const stats = [
  { icon: Terminal, value: "10K+", label: "Lines of Code" },
  { icon: Users, value: "50+", label: "Happy Clients" },
  { icon: Award, value: "15+", label: "Awards Won" },
  { icon: Coffee, value: "∞", label: "Cups of Coffee" },
];

export const AboutSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-sm text-primary mb-4 block">
              {"// ABOUT US"}
            </span>
            <h2 className="section-heading mb-6">
              Crafting Digital
              <br />
              <span className="text-primary">Excellence</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              At uniqueweb, we're passionate about pushing the boundaries of web development. 
              Our team of expert developers and designers work together to create intelligent, 
              beautiful, and performant digital solutions.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe in the power of AI to transform how businesses operate online. 
              From startups to enterprises, we've helped organizations leverage cutting-edge 
              technology to achieve their goals.
            </p>
            <Button variant="outline" size="lg">
              Learn More About Us
            </Button>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
              >
                <stat.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <div className="font-mono text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
