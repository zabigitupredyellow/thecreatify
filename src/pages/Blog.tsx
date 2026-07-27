import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Calendar, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const posts = [
  {
    title: "The Future of AI in Web Development",
    excerpt: "Exploring how artificial intelligence is reshaping the way we build and interact with websites. From automated coding to intelligent user experiences.",
    date: "Dec 15, 2024",
    category: "AI",
    readTime: "5 min",
    slug: "future-ai-web-development",
  },
  {
    title: "Building Scalable Applications with React",
    excerpt: "Best practices for creating large-scale React applications that perform well under pressure. Learn about state management, code splitting, and more.",
    date: "Dec 10, 2024",
    category: "Development",
    readTime: "8 min",
    slug: "scalable-react-apps",
  },
  {
    title: "Design Systems: A Complete Guide",
    excerpt: "How to create and maintain a design system that scales across your entire organization. From tokens to components.",
    date: "Dec 5, 2024",
    category: "Design",
    readTime: "10 min",
    slug: "design-systems-guide",
  },
  {
    title: "Machine Learning for Beginners",
    excerpt: "An introduction to machine learning concepts and how to get started with your first ML project.",
    date: "Nov 28, 2024",
    category: "AI",
    readTime: "12 min",
    slug: "ml-beginners-guide",
  },
  {
    title: "Optimizing Core Web Vitals",
    excerpt: "Practical tips to improve your website's performance scores and provide better user experience.",
    date: "Nov 20, 2024",
    category: "Performance",
    readTime: "6 min",
    slug: "core-web-vitals",
  },
  {
    title: "The Rise of Edge Computing",
    excerpt: "How edge computing is changing the landscape of web development and what it means for your applications.",
    date: "Nov 15, 2024",
    category: "Infrastructure",
    readTime: "7 min",
    slug: "edge-computing",
  },
];

const categories = ["All", "AI", "Development", "Design", "Performance", "Infrastructure"];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[120px]" />
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {"// BLOG"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Insights &
                <br />
                <span className="text-primary glow-text">Resources</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Stay updated with the latest trends, tutorials, and insights from our team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-8">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50 border-border"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    <Card variant="glow" interactive className="h-full group">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge variant="secondary" className="font-mono text-xs">
                            {post.category}
                          </Badge>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-mono text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                          {post.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm text-primary font-mono group-hover:gap-2 transition-all">
                          Read more <ArrowRight className="h-4 w-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No articles found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
