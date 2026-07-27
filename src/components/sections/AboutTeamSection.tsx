import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  {
    name: "Alex Chen",
    role: "Creative Director",
    bio: "15+ years in digital design",
    initials: "AC",
    color: "from-primary to-gold-light",
  },
  {
    name: "Sarah Miller",
    role: "Lead Developer",
    bio: "Full-stack expert",
    initials: "SM",
    color: "from-secondary to-purple-light",
  },
  {
    name: "James Wilson",
    role: "UI/UX Designer",
    bio: "User experience specialist",
    initials: "JW",
    color: "from-accent to-rose",
  },
  {
    name: "Emma Davis",
    role: "Project Manager",
    bio: "Certified PMP",
    initials: "ED",
    color: "from-cyan to-emerald",
  },
];

export const AboutTeamSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-[5%] w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-block">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Meet The <span className="gradient-text">Experts</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A passionate team of creatives and developers dedicated to 
            crafting exceptional digital experiences.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card p-6 text-center hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
                {/* Avatar */}
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.color} mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl font-display font-bold text-white">
                    {member.initials}
                  </span>
                </div>
                
                {/* Info */}
                <h3 className="font-display font-semibold text-lg mb-1">
                  {member.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  {member.bio}
                </p>
                
                {/* Social */}
                <div className="flex justify-center gap-2">
                  <a 
                    href="#" 
                    className="w-8 h-8 rounded-full glass border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 rounded-full glass border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link to="/about">
            <Button variant="outline" className="rounded-full px-8 border-primary/30 hover:bg-primary/10 group">
              Learn More About Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
