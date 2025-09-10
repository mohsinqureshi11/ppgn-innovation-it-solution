import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  ExternalLink, 
  Calendar, 
  Tag, 
  Filter,
  Eye,
  Code,
  Smartphone,
  Cloud,
  Shield,
  Database,
  Zap
} from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const categories = ['All', 'Web Development', 'Mobile Apps', 'Cloud Solutions', 'AI/ML', 'Cybersecurity'];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern e-commerce solution with advanced features including payment integration, inventory management, and analytics dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      category: "Web Development",
      year: "2024",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      gradient: "from-theme-jordy to-theme-periwinkle3",
      icon: Code
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Secure mobile banking application with biometric authentication, real-time transactions, and financial planning tools.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      category: "Mobile Apps",
      year: "2024",
      technologies: ["React Native", "Firebase", "Biometric Auth"],
      gradient: "from-theme-lavender1 to-theme-periwinkle1",
      icon: Smartphone
    },
    {
      id: 3,
      title: "Cloud Migration Project",
      description: "Enterprise cloud migration strategy and implementation for a Fortune 500 company, reducing costs by 40%.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      category: "Cloud Solutions",
      year: "2023",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      gradient: "from-theme-alice to-theme-jordy",
      icon: Cloud
    },
    {
      id: 4,
      title: "AI-Powered Analytics",
      description: "Machine learning platform for predictive analytics and business intelligence with real-time data processing.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      category: "AI/ML",
      year: "2024",
      technologies: ["Python", "TensorFlow", "Apache Spark", "PostgreSQL"],
      gradient: "from-theme-purple to-theme-pink",
      icon: Database
    },
    {
      id: 5,
      title: "Cybersecurity Suite",
      description: "Comprehensive security solution with threat detection, vulnerability assessment, and incident response automation.",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop",
      category: "Cybersecurity",
      year: "2023",
      technologies: ["Python", "SIEM", "Machine Learning", "API Security"],
      gradient: "from-theme-pink to-theme-orange",
      icon: Shield
    },
    {
      id: 6,
      title: "Custom CRM System",
      description: "Tailored customer relationship management system designed specifically for the client's unique business processes.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      category: "Web Development",
      year: "2024",
      technologies: ["Next.js", "GraphQL", "PostgreSQL", "Redis"],
      gradient: "from-theme-yellow to-theme-orange",
      icon: Code
    },
    {
      id: 7,
      title: "Smart IoT Dashboard",
      description: "Real-time IoT monitoring dashboard with predictive maintenance and automated alerts for industrial equipment.",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop",
      category: "AI/ML",
      year: "2024",
      technologies: ["React", "Python", "InfluxDB", "MQTT"],
      gradient: "from-theme-periwinkle3 to-theme-purple",
      icon: Database
    },
    {
      id: 8,
      title: "Cross-Platform Mobile App",
      description: "Feature-rich mobile application for fitness tracking with social features and gamification elements.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      category: "Mobile Apps",
      year: "2023",
      technologies: ["Flutter", "Firebase", "Google Maps", "Health APIs"],
      gradient: "from-theme-lavender1 to-theme-periwinkle2",
      icon: Smartphone
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-theme-purple via-theme-periwinkle3 to-black text-white animate-gradient-x">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-theme-jordy via-theme-purple to-theme-periwinkle1 bg-clip-text text-transparent animate-gradient-x"
            whileHover={{ scale: 1.02 }}
          >
            Our Portfolio
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Showcasing our successful projects and innovative solutions that drive business transformation
          </p>
        </motion.div>

        {/* Filter System */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-center mb-8">
            <Filter className="w-6 h-6 text-blue-400 mr-3" />
            <h2 className="text-2xl font-bold text-white">Filter Projects</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 text-white shadow-lg animate-gradient-x'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={`${activeFilter}-${project.id}`}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  rotateX: 5
                }}
                transition={{ duration: 0.3 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-64">
                  <motion.img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-500`}
                  />
                  
                  {/* Category Badge */}
                  <motion.div 
                    className="absolute top-4 left-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    <span className={`bg-gradient-to-r ${project.gradient} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1`}>
                      <Tag className="w-3 h-3" />
                      {project.category}
                    </span>
                  </motion.div>
                  
                  {/* Year Badge */}
                  <motion.div 
                    className="absolute top-4 right-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    <span className="bg-black/50 backdrop-blur-lg text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.year}
                    </span>
                  </motion.div>

                  {/* Hover Content */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                  >
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-2xl flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <project.icon className="w-8 h-8 text-white" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <motion.h3 
                    className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span 
                        key={techIndex}
                        className="bg-white/10 text-gray-300 px-2 py-1 rounded text-xs"
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
                        transition={{ duration: 0.2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <motion.button 
                    className={`w-full bg-gradient-to-r ${project.gradient} text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2`}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye className="w-4 h-4" />
                    View Project
                  </motion.button>
                </div>

                {/* Hover Effect Overlay */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: "500+", label: "Projects Completed", icon: Code },
            { number: "200+", label: "Happy Clients", icon: Zap },
            { number: "10+", label: "Years Experience", icon: Calendar },
            { number: "99%", label: "Success Rate", icon: Shield }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-gradient-x"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-2">{stat.number}</h3>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center bg-gradient-to-r from-theme-jordy to-theme-purple rounded-3xl p-16 relative overflow-hidden animate-gradient-x"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-theme-jordy/20 to-theme-purple/20 rounded-3xl"
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <div className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Zap className="w-20 h-20 mx-auto mb-8 text-white" />
            </motion.div>
            <h2 className="text-4xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
            <p className="text-xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Let's bring your vision to life with our expertise and innovative solutions. Join our portfolio of success stories.
            </p>
            <motion.button 
              className="theme-button font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl hover:shadow-white/25 flex items-center gap-3 mx-auto"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/contact'}
            >
              <span>Start Your Project</span>
              <ExternalLink className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
