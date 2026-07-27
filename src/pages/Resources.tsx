import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Book, FileText, Video, Download, ExternalLink, Code2, Lightbulb, Wrench } from "lucide-react";

const resources = [
  {
    icon: Book,
    title: "Documentation",
    description: "Comprehensive guides and API references for all our tools and services.",
    type: "Docs",
    link: "#",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video guides to help you get started and master our solutions.",
    type: "Video",
    link: "#",
  },
  {
    icon: FileText,
    title: "Case Studies",
    description: "Real-world examples of how we've helped businesses achieve their goals.",
    type: "PDF",
    link: "#",
  },
  {
    icon: Code2,
    title: "Code Examples",
    description: "Ready-to-use code snippets and templates for common use cases.",
    type: "GitHub",
    link: "#",
  },
  {
    icon: Lightbulb,
    title: "Best Practices",
    description: "Industry-standard practices for building robust web applications.",
    type: "Guide",
    link: "#",
  },
  {
    icon: Wrench,
    title: "Developer Tools",
    description: "Free tools and utilities to boost your development workflow.",
    type: "Tools",
    link: "#",
  },
];

const downloads = [
  { title: "AI Integration Starter Kit", size: "2.4 MB", type: "ZIP" },
  { title: "React Component Library", size: "1.8 MB", type: "ZIP" },
  { title: "Design System Templates", size: "5.2 MB", type: "Figma" },
  { title: "API Documentation", size: "450 KB", type: "PDF" },
];

const faqs = [
  {
    question: "How do I get started with your services?",
    answer: "Simply reach out through our contact form or schedule a call. We'll discuss your needs and create a tailored plan for your project.",
  },
  {
    question: "What technologies do you specialize in?",
    answer: "We specialize in React, Next.js, TypeScript, Python for AI/ML, and various cloud platforms like AWS and Vercel.",
  },
  {
    question: "Do you offer ongoing support?",
    answer: "Yes! We provide 24/7 support for all our projects with dedicated account managers and technical support teams.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity. A simple website might take 2-4 weeks, while complex AI solutions can take 2-6 months.",
  },
];

const Resources = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// RESOURCES"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Everything You
                <br />
                <span className="text-primary glow-text">Need to Succeed</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Guides, tutorials, tools, and resources to help you build amazing things.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// LEARN & GROW"}
              </span>
              <h2 className="section-heading">
                Resource <span className="text-primary">Library</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((resource, index) => (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="glow" interactive className="h-full group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <resource.icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="secondary" className="font-mono text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                      <h3 className="font-mono text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {resource.description}
                      </p>
                      <a
                        href={resource.link}
                        className="inline-flex items-center gap-1 text-sm text-primary font-mono hover:underline"
                      >
                        Explore <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Downloads */}
        <section className="py-20 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// FREE DOWNLOADS"}
              </span>
              <h2 className="section-heading">
                Starter <span className="text-primary">Kits</span>
              </h2>
            </motion.div>

            <div className="max-w-2xl mx-auto space-y-4">
              {downloads.map((download, index) => (
                <motion.div
                  key={download.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Download className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-mono text-sm font-semibold group-hover:text-primary transition-colors">
                        {download.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {download.size} • {download.type}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Download
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// FAQ"}
              </span>
              <h2 className="section-heading">
                Common <span className="text-primary">Questions</span>
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card variant="terminal">
                    <CardContent className="p-6">
                      <h4 className="font-mono text-base font-semibold mb-3 text-primary">
                        {faq.question}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </CardContent>
                  </Card>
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

export default Resources;
