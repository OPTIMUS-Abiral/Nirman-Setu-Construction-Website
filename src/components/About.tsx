import { motion } from "framer-motion";
import {
  Shield, 
  Award, 
  Eye, 
  Handshake, 
  Lightbulb,
  Target,
  Compass
} from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Quality",
    description: "Delivering excellence in every project with rigorous quality standards",
  },
  {
    icon: Shield,
    title: "Safety",
    description: "Zero-compromise approach to workplace and project safety",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Open communication and honest dealings with all stakeholders",
  },
  {
    icon: Handshake,
    title: "Commitment",
    description: "Dedicated to meeting deadlines and exceeding expectations",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing modern techniques and sustainable practices",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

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
            About Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Building Nepal's Future
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Nirman Setu Construction Pvt. Ltd. has been a trusted name in civil engineering 
            and commercial construction in Nepal for over 15 years.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background/50 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors group"
          >
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
              <Compass className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver construction projects with the highest standards of professionalism, 
              safety, and quality while building lasting relationships with our clients and 
              contributing to Nepal's infrastructure development.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-background/50 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors group"
          >
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
              <Target className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              Our Vision
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To become the leading construction company in Nepal, recognized for sustainable 
              infrastructure development, innovative building solutions, and setting new 
              industry standards for quality and reliability.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Our Core Values
          </h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              className="bg-background/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-accent/50 hover:shadow-gold/10 hover:shadow-xl transition-all duration-300 group text-center"
            >
              <div className="w-12 h-12 mx-auto bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <value.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">
                {value.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;