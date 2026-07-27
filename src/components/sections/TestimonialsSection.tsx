import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content: "The Creatify transformed our entire digital presence. Their attention to detail and creative vision exceeded our expectations. Absolutely phenomenal work!",
    rating: 5,
    initials: "SJ",
    color: "from-primary to-gold-light",
  },
  {
    name: "Michael Chen",
    role: "Founder, DataFlow",
    content: "Working with The Creatify was a game-changer for our startup. They delivered a world-class website that perfectly captures our brand identity.",
    rating: 5,
    initials: "MC",
    color: "from-secondary to-purple-light",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, Luxe Brand",
    content: "Professional, responsive, and incredibly talented. The team created a stunning e-commerce platform that has significantly boosted our sales.",
    rating: 5,
    initials: "ER",
    color: "from-accent to-rose",
  },
  {
    name: "David Kim",
    role: "CTO, CloudTech",
    content: "Exceptional technical expertise combined with beautiful design. They built a complex platform that's both powerful and user-friendly.",
    rating: 5,
    initials: "DK",
    color: "from-cyan to-emerald",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/5" />
      
      <motion.div
        animate={{ y: [0, -15, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-[10%] w-80 h-80 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-20 right-[5%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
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
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Client <span className="gradient-text">Reviews</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Don't just take our word for it. Here's what our clients 
            have to say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card h-full p-8 hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="h-16 w-16 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed mb-8 relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-base font-bold text-white">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
