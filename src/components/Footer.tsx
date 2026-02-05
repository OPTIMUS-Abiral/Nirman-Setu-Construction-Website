import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  ArrowUp
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Careers", href: "#careers" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Building Construction",
  "Infrastructure Projects",
  "Renovation & Maintenance",
  "Project Management",
];

const socialLinks = [
  {
    icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=61584855746050",
    label: "Facebook"
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/nirmansetuconstruction/",
    label: "Instagram"
  },
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn"
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col h-full"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-accent-foreground text-xl"><img src="/nirman-setu.png" alt="" /></span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-foreground leading-tight">
                  Nirman Setu
                </span>
                <span className="text-xs text-muted-foreground tracking-wider uppercase">
                  Construction Pvt. Ltd.
                </span>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Building reliable infrastructure for a stronger tomorrow.
              15+ years of excellence in construction and civil engineering across Nepal.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-background rounded-lg flex items-center justify-center border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                </a>
              ))}
            </div>

          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-heading font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-heading font-bold text-foreground mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground">{service}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-heading font-bold text-foreground mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Kathmandu, Nepal</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  <a href="tel:+9779851254118" className="block hover:text-accent transition-colors">
                    +977-9851254118
                  </a>
                  <a href="tel:+9779765227256" className="block hover:text-accent transition-colors">
                    +977-9765227256
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:nirmansetuconstruction01@gmail.com"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  nirmansetuconstruction01@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
      <div className="ml-20 pb-3 text-xs text-muted-foreground">
        &nbsp;&nbsp;&nbsp;Designed & Developed by Ishan Shrestha.
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">

        <div className="container mx-auto px-4 lg:px-8 py-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {new Date().getFullYear()} Nirman Setu Construction Pvt. Ltd. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-gold hover:bg-gold-dark transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5 text-accent-foreground" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;