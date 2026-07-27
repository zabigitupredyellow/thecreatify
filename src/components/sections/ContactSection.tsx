import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Clock,
  ArrowRight
} from "lucide-react";
import { useContactInfo } from "@/hooks/useContactInfo";

export const ContactSection = () => {
  const { data: contactInfo } = useContactInfo();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="contact">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/5" />
      <div className="absolute inset-0 grid-pattern opacity-5" />
      
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-20 right-[10%] w-80 h-80 bg-primary/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 left-[5%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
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
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a project in mind? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold mb-6">
                Send Us a Message
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block text-muted-foreground">
                      First Name
                    </label>
                    <Input 
                      placeholder="John" 
                      className="bg-muted/50 border-border/50 focus:border-primary/50 h-12 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block text-muted-foreground">
                      Last Name
                    </label>
                    <Input 
                      placeholder="Doe" 
                      className="bg-muted/50 border-border/50 focus:border-primary/50 h-12 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-muted/50 border-border/50 focus:border-primary/50 h-12 rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">
                    Subject
                  </label>
                  <Input 
                    placeholder="How can we help?" 
                    className="bg-muted/50 border-border/50 focus:border-primary/50 h-12 rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your project..."
                    rows={5}
                    className="bg-muted/50 border-border/50 focus:border-primary/50 rounded-xl resize-none"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full rounded-xl h-12 bg-gradient-to-r from-primary to-gold-dark text-primary-foreground hover:opacity-90 group shadow-lg shadow-primary/20"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Info Cards */}
            <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Email Us</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    We'll respond within 24 hours
                  </p>
                  <a 
                    href={`mailto:${contactInfo?.email || 'hello@thecreatify.dev'}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {contactInfo?.email || 'hello@thecreatify.dev'}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-purple-light/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Call Us</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    Mon-Fri from 9am to 6pm
                  </p>
                  <a 
                    href={`tel:${contactInfo?.phone || '+1 (555) 123-4567'}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {contactInfo?.phone || '+1 (555) 123-4567'}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-rose/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Visit Us</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    Come say hello at our office
                  </p>
                  <p className="text-foreground font-medium">
                    123 Creative Street<br />
                    San Francisco, CA 94102
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/20 to-emerald/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="h-6 w-6 text-cyan" />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Working Hours</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    When we're available
                  </p>
                  <p className="text-foreground font-medium">
                    Monday - Friday: 9am - 6pm<br />
                    Saturday: 10am - 2pm
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="glass-card p-4 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Interactive map coming soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
