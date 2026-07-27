import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "AI-Powered E-Commerce Platform",
    description: "Full-stack e-commerce solution with AI product recommendations, automated inventory management, and intelligent customer support chatbot.",
    tags: ["React", "Node.js", "OpenAI", "MongoDB"],
    category: "E-Commerce",
    gradient: "from-primary/20 to-accent/20",
    link: "#",
  },
  {
    title: "Healthcare Automation System",
    description: "Automated patient scheduling, AI-driven diagnosis assistance, and workflow optimization for a major healthcare provider.",
    tags: ["Python", "TensorFlow", "React", "PostgreSQL"],
    category: "Healthcare",
    gradient: "from-accent/20 to-primary/20",
    link: "#",
  },
  {
    title: "Smart Document Processing",
    description: "AI document extraction and processing system that reduced manual data entry by 85% for a financial services company.",
    tags: ["OCR", "NLP", "Python", "AWS"],
    category: "FinTech",
    gradient: "from-terminal-green/20 to-primary/20",
    link: "#",
  },
  {
    title: "Real-Time Analytics Dashboard",
    description: "Custom analytics platform with real-time data visualization, predictive insights, and automated reporting capabilities.",
    tags: ["Next.js", "D3.js", "WebSocket", "Redis"],
    category: "Analytics",
    gradient: "from-primary/20 to-terminal-green/20",
    link: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary mb-4 block">
            {"// MY WORK"}
          </span>
          <h2 className="section-heading mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore some of our recent work. Each project represents our commitment 
            to excellence and innovation.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="glow" interactive className="h-full overflow-hidden group">
                {/* Project Preview */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Badge variant="secondary" className="font-mono text-xs mb-2">
                        {project.category}
                      </Badge>
                      <div className="w-20 h-20 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                        <span className="font-mono text-2xl font-bold text-primary">
                          {project.title.split(' ').map(w => w[0]).slice(0, 2).join('')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="font-mono text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-1 text-sm text-primary font-mono hover:underline"
                    >
                      View Project <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/services">
            <Button variant="outline" className="group">
              View All Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
