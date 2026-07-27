import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import finflowImg from "@/assets/projects/finflow-dashboard.jpg";
import bloomImg from "@/assets/projects/bloom-ecommerce.jpg";
import taskmasterImg from "@/assets/projects/taskmaster-app.jpg";
import cloudsyncImg from "@/assets/projects/cloudsync-landing.jpg";

const projects = [
  {
    title: "FinFlow Dashboard",
    category: "Web Development",
    image: finflowImg,
    description: "Modern analytics dashboard for financial management",
  },
  {
    title: "Bloom E-commerce",
    category: "E-Commerce",
    image: bloomImg,
    description: "Luxury fashion brand online store",
  },
  {
    title: "TaskMaster Pro",
    category: "SaaS Platform",
    image: taskmasterImg,
    description: "Project management solution for teams",
  },
  {
    title: "CloudSync Platform",
    category: "Branding & Web",
    image: cloudsyncImg,
    description: "Cloud storage startup complete rebrand",
  },
];

export const PortfolioSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/5" />
      
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-[5%] w-72 h-72 bg-accent/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-20 right-[10%] w-80 h-80 bg-primary/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <span className="section-label mb-6 inline-block">
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <Link 
            to="/work"
            className="group flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            View All Work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden glass-card hover:border-primary/50 transition-all duration-500">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full glass text-xs font-medium text-primary border-primary/30">
                  {project.category}
                </div>
                
                {/* View Project Button */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg shadow-primary/30">
                  <ExternalLink className="h-4 w-4 text-primary-foreground" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
