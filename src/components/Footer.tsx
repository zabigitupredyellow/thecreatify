import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Github, 
  Mail,
  ArrowRight,
  MapPin,
  Phone
} from "lucide-react";
import { useContactInfo } from "@/hooks/useContactInfo";

const footerLinks = {
  services: [
    { name: "Web Development", path: "/services" },
    { name: "UI/UX Design", path: "/services" },
    { name: "Graphic Design", path: "/services" },
    { name: "Branding", path: "/services" },
    { name: "SEO", path: "/services" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Our Work", path: "/work" },
    { name: "Blog", path: "/blog" },
    { name: "Careers", path: "/about" },
    { name: "Contact", path: "/contact" },
  ],
  resources: [
    { name: "Case Studies", path: "/work" },
    { name: "Resources", path: "/resources" },
    { name: "FAQ", path: "/about" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Github, href: "#", label: "GitHub" },
];

export const Footer = () => {
  const { data: contactInfo } = useContactInfo();

  return (
    <footer className="relative border-t border-border/30 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Newsletter Section */}
        <div className="py-16 border-b border-border/30">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                Subscribe to Our <span className="gradient-text">Newsletter</span>
              </h3>
              <p className="text-muted-foreground mb-8">
                Get the latest insights, tips, and updates delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="rounded-full bg-muted/50 border-border/50 focus:border-primary/50 h-12"
                />
                <Button className="rounded-full px-6 bg-gradient-to-r from-primary to-gold-dark text-primary-foreground hover:opacity-90 h-12">
                  Subscribe
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-3 group mb-6">
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary via-gold-light to-secondary flex items-center justify-center shadow-lg">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-xl font-bold tracking-tight">
                    The Creatify
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    Digital Agency
                  </span>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm max-w-sm mb-6 leading-relaxed">
                A premium creative agency crafting exceptional digital experiences 
                that elevate brands and drive business growth.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <a 
                  href={`mailto:${contactInfo?.email || 'hello@thecreatify.dev'}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {contactInfo?.email || 'hello@thecreatify.dev'}
                </a>
                <a 
                  href={`tel:${contactInfo?.phone || '+1 (555) 123-4567'}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {contactInfo?.phone || '+1 (555) 123-4567'}
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  San Francisco, CA
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full glass border-primary/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display text-sm font-semibold mb-5 text-foreground">
                Services
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display text-sm font-semibold mb-5 text-foreground">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-display text-sm font-semibold mb-5 text-foreground">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} The Creatify. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
