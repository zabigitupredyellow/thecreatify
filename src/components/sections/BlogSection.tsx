import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "The Future of Web Design in 2025",
    excerpt: "Exploring emerging trends including AI-powered design tools, 3D elements, and immersive experiences.",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    category: "Design",
    slug: "future-web-design-2025",
    color: "from-primary to-gold-light",
  },
  {
    title: "Building Scalable React Applications",
    excerpt: "Best practices for creating large-scale React applications that perform well under pressure.",
    date: "Jan 10, 2025",
    readTime: "8 min read",
    category: "Development",
    slug: "scalable-react-apps",
    color: "from-secondary to-purple-light",
  },
  {
    title: "Brand Identity: More Than Just a Logo",
    excerpt: "Understanding how comprehensive branding creates lasting impressions and drives business growth.",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    category: "Branding",
    slug: "brand-identity-guide",
    color: "from-accent to-rose",
  },
];

export const BlogSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 grid-pattern opacity-5" />

      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-40 left-[5%] w-80 h-80 bg-accent/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <span className="section-label mb-6 inline-block">
              Our Blog
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Latest <span className="gradient-text">Insights</span>
            </h2>
          </div>
          <Link 
            to="/blog"
            className="group flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            View All Articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="group block h-full">
                <div className="glass-card h-full p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
                  {/* Category & Date */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${post.color} text-white`}>
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
