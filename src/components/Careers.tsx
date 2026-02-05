import { motion } from "framer-motion";
import { Briefcase, Users, Heart, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Briefcase,
    title: "Growth Opportunities",
    description: "Continuous learning and career advancement programs",
  },
  {
    icon: Users,
    title: "Team Culture",
    description: "Collaborative environment with experienced professionals",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    description: "Flexible policies and employee wellness initiatives",
  },
  {
    icon: Rocket,
    title: "Impactful Projects",
    description: "Work on projects that shape Nepal's infrastructure",
  },
];

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Careers = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="careers" className="py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium uppercase tracking-widest text-sm">
              Join Our Team
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Build Your Career With Us
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Join a team of passionate professionals dedicated to building Nepal's future. 
              We're always looking for talented engineers, project managers, and construction 
              experts who share our commitment to excellence.
            </p>
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-gold-dark shadow-gold"
              onClick={scrollToContact}
            >
              View Open Positions
            </Button>
          </motion.div>

          {/* Benefits Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-6"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="bg-background/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-accent/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <benefit.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Careers;