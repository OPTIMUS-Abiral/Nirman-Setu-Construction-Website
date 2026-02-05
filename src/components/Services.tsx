import { motion } from "framer-motion";
import {
  Building, 
  Route, 
  Hammer, 
  ClipboardList,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building,
    title: "Building Construction",
    description: "From residential complexes to commercial high-rises, we deliver exceptional building projects with modern designs and sustainable materials.",
    features: ["Commercial Buildings", "Residential Complexes", "Industrial Facilities"],
  },
  {
    icon: Route,
    title: "Infrastructure Projects",
    description: "Large-scale infrastructure development including roads, bridges, and highways that connect communities and drive economic growth.",
    features: ["Road Construction", "Bridge Engineering", "Highway Development"],
  },
  {
    icon: Hammer,
    title: "Renovation & Maintenance",
    description: "Comprehensive renovation and maintenance services to restore, upgrade, and extend the life of existing structures.",
    features: ["Building Restoration", "Structural Repairs", "Modernization"],
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "End-to-end project management services ensuring timely delivery, cost efficiency, and quality assurance at every stage.",
    features: ["Planning & Design", "Resource Management", "Quality Control"],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const Services = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-widest text-sm">
            What We Do
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to meet the diverse needs 
            of our clients across Nepal.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-all duration-500 overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-accent/10 transition-all duration-500" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-accent hover:text-gold-light hover:bg-transparent group/btn"
                  onClick={scrollToContact}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;