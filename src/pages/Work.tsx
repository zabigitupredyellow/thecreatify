import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import finflowImg from "@/assets/projects/finflow-dashboard.jpg";
import bloomImg from "@/assets/projects/bloom-ecommerce.jpg";
import taskmasterImg from "@/assets/projects/taskmaster-app.jpg";
import cloudsyncImg from "@/assets/projects/cloudsync-landing.jpg";
import heroBgImg from "@/assets/hero-bg.jpg";

const projects = [
  {
    title: "FinFlow Dashboard",
    category: "Full-Stack Development",
    description: "A comprehensive financial management dashboard with real-time analytics, reporting, and payment integrations.",
    image: finflowImg,
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    tech: "React + Node.js",
  },
  {
    title: "Bloom E-commerce",
    category: "E-Commerce Development",
    description: "Custom e-commerce platform with inventory management, payment processing, and order tracking.",
    image: bloomImg,
    tags: ["Next.js", "Shopify API", "Tailwind"],
    tech: "Next.js + Shopify",
  },
  {
    title: "TaskMaster App",
    category: "Web Application",
    description: "Real-time collaborative task management app with team features and workflow automation.",
    image: taskmasterImg,
    tags: ["React", "TypeScript", "Supabase", "PWA"],
    tech: "React + Supabase",
  },
  {
    title: "CloudSync Platform",
    category: "SaaS Development",
    description: "Cloud storage platform with secure file sharing, real-time collaboration, and enterprise integrations.",
    image: cloudsyncImg,
    tags: ["Next.js", "AWS S3", "GraphQL"],
    tech: "Next.js + AWS",
  },
  {
    title: "HealthTrack Pro",
    category: "Healthcare Web App",
    description: "Patient management system with appointment scheduling, medical records, and telemedicine features.",
    image: bloomImg,
    tags: ["React", "Express", "MongoDB", "WebRTC"],
    tech: "MERN Stack",
  },
  {
    title: "DevConnect Hub",
    category: "Social Platform",
    description: "Developer community platform with project showcases, job boards, and real-time messaging.",
    image: taskmasterImg,
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    tech: "Next.js + Prisma",
  },
];

const Work = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-24 relative overflow-hidden">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${heroBgImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
          
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-20 right-[10%] w-72 h-72 bg-primary/20 rounded-full blur-3xl"
          />
          
          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="inline-block text-sm font-semibold text-primary mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                Our Portfolio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                Projects We're
                <br />
                <span className="gradient-text">Proud Of</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                A showcase of web applications, platforms, and digital solutions 
                we've built for clients across various industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/40 bg-card/80 backdrop-blur-sm card-hover">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                    
                    {/* Tech Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-sm border border-border/50">
                      <Code2 className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-medium">{project.tech}</span>
                    </div>
                    
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 glow-primary">
                      <ArrowUpRight className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <span className="text-sm text-primary font-medium">{project.category}</span>
                    <h3 className="font-display text-2xl font-semibold mt-1 mb-2 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Work;
