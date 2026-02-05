import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, MapPin } from "lucide-react";

import projectBuilding from "@/assets/project-building.jpg";
import projectInfrastructure from "@/assets/project-infrastructure.jpg";
import projectRenovation from "@/assets/project-renovation.jpg";
import projectWarehouse from "@/assets/project-warehouse.jpg";
import projectResidential from "@/assets/project-residential.jpg";
import projectBridge from "@/assets/project-bridge.jpg";

const categories = ["All", "Buildings", "Infrastructure", "Renovation"];

const projects = [
  // Infrastructure projects included below
  {
    id: 1,
    title: "Kathmandu Commercial Tower",
    category: "Buildings",
    location: "Kathmandu, Nepal",
    image: projectBuilding,
  },
  {
    id: 2,
    title: "National Highway Extension",
    category: "Infrastructure",
    location: "Pokhara Highway",
    image: projectInfrastructure,
  },
  {
    id: 3,
    title: "Heritage Building Restoration",
    category: "Renovation",
    location: "Patan, Nepal",
    image: projectRenovation,
  },
  {
    id: 4,
    title: "Industrial Warehouse Complex",
    category: "Buildings",
    location: "Birgunj Industrial Zone",
    image: projectWarehouse,
  },
  {
    id: 5,
    title: "Residential Apartment Complex",
    category: "Buildings",
    location: "Lalitpur, Nepal",
    image: projectResidential,
  },
  {
    id: 6,
    title: "River Crossing Bridge",
    category: "Infrastructure",
    location: "Narayani River",
    image: projectBridge,
  },
  {
    id: 7,
    title: "Historic Temple Preservation",
    category: "Renovation",
    location: "Bhaktapur Durbar Square",
    image: projectRenovation,
  },
  {
    id: 8,
    title: "Old Factory Modernization",
    category: "Renovation",
    location: "Hetauda Industrial Estate",
    image: projectRenovation,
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
    transition: { staggerChildren: 0.1 }
  }
};

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);



  return (
    <section id="projects" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium uppercase tracking-widest text-sm">
            Our Work
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our portfolio of successfully completed construction and
            infrastructure projects across Nepal.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                ? "bg-accent text-accent-foreground shadow-gold"
                : "bg-background text-muted-foreground hover:text-foreground border border-border hover:border-accent/50"
                }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5 }}
              layout
              className="group relative rounded-xl overflow-hidden aspect-square cursor-pointer"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                </div>

                {/* Quick View Button */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-gold">
                    <Eye className="w-5 h-5 text-accent-foreground" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;