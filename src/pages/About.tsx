import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Lightbulb, Users, Target, Award, Sparkles, ArrowRight, Code2, Rocket, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import aiAutomationImg from "@/assets/ai-automation-hero.jpg";

const values = [
  {
    icon: Code2,
    title: "Technical Excellence",
    description: "We use the latest technologies and best practices to deliver high-quality, maintainable code.",
    gradient: "gradient-lavender",
  },
  {
    icon: Rocket,
    title: "Innovation Driven",
    description: "We stay ahead of the curve, constantly learning and implementing cutting-edge solutions.",
    gradient: "gradient-mint",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "We work closely with our clients as partners, ensuring your vision is realized perfectly.",
    gradient: "gradient-peach",
  },
  {
    icon: Shield,
    title: "Reliable Delivery",
    description: "We deliver on time, every time, with transparent communication throughout the project.",
    gradient: "gradient-lavender",
  },
];

const team = [
  {
    name: "Alex Chen",
    role: "Lead Developer",
    gradient: "gradient-lavender",
    skills: ["React", "Node.js", "AWS"],
  },
  {
    name: "Sarah Miller",
    role: "Full-Stack Engineer",
    gradient: "gradient-mint",
    skills: ["Next.js", "PostgreSQL", "Docker"],
  },
  {
    name: "James Wilson",
    role: "Frontend Developer",
    gradient: "gradient-peach",
    skills: ["TypeScript", "Vue.js", "Tailwind"],
  },
];

const milestones = [
  { year: "2019", title: "Founded", description: "Started with a passion for web development" },
  { year: "2020", title: "First 25 Clients", description: "Built trust through quality work" },
  { year: "2022", title: "Team of 10+", description: "Expanded our development team" },
  { year: "2024", title: "100+ Projects", description: "Milestone achievement unlocked" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-24 relative overflow-hidden">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${aiAutomationImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
          
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-20 left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 12, repeat: Infinity, delay: 1 }}
            className="absolute bottom-20 right-[10%] w-80 h-80 bg-secondary/15 rounded-full blur-3xl"
          />
          
          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
              >
                <Award className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Since 2019</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                Building the Future
                <br />
                <span className="gradient-text">of the Web</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                We're a passionate team of developers who believe 
                great code can transform businesses and drive success.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story & Stats */}
        <section className="py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block text-sm font-semibold text-primary mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
                  From Code to
                  <br />
                  <span className="gradient-text">Success</span>
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed text-lg">
                  The Creatify was founded with a mission: to deliver exceptional web development 
                  that helps businesses succeed in the digital world.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  With over 100 successful projects and clients across the globe, we've 
                  established ourselves as a trusted partner for startups and enterprises 
                  looking for reliable, scalable web solutions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  What sets us apart? Our commitment to code quality, performance, 
                  and delivering projects that exceed expectations.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { value: "100+", label: "Projects Delivered" },
                  { value: "50+", label: "Happy Clients" },
                  { value: "99%", label: "Client Retention" },
                  { value: "5+", label: "Years Experience" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 text-center card-hover"
                  >
                    <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline */}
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
                Milestones
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                Our Journey
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full border-border/40 bg-card/80 backdrop-blur-sm card-hover">
                    <CardContent className="p-6">
                      <div className="font-display text-4xl font-bold text-primary mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {milestone.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block text-sm font-semibold text-primary mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                What Drives Us
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`h-full text-center border-border/40 card-hover ${value.gradient} bg-card/50 backdrop-blur-sm`}>
                    <CardContent className="p-6">
                      <div className="w-14 h-14 rounded-2xl bg-card/80 backdrop-blur-sm flex items-center justify-center mx-auto mb-5 border border-border/50">
                        <value.icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-3">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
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
                Our Team
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                Meet The Developers
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center border-border/40 bg-card/80 backdrop-blur-sm card-hover">
                    <CardContent className="p-6">
                      <div className={`w-24 h-24 rounded-full ${member.gradient} mx-auto mb-4 flex items-center justify-center border border-border/50`}>
                        <span className="text-2xl font-display font-bold text-primary">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{member.role}</p>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {member.skills.map((skill) => (
                          <span 
                            key={skill}
                            className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {skill}
                          </span>
                        ))}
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
                Let's Work Together
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Ready to build something amazing? We'd love to hear about your project.
              </p>
              <Link to="/contact">
                <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 group glow-primary">
                  Start a Conversation
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
