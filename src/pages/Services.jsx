import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Code, 
  Smartphone, 
  Cloud, 
  Shield, 
  Database, 
  Cpu, 
  Globe,
  Zap,
  Filter,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Development', 'AI/ML', 'Cloud', 'Mobile', 'Security'];

  const technologies = [
    {
      name: "React",
      category: "Web Development",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description: "A JavaScript library for building user interfaces with component-based architecture.",
      gradient: "from-theme-sage to-theme-medium-sage"
    },
    {
      name: "Node.js",
      category: "Web Development", 
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      description: "JavaScript runtime built on Chrome's V8 engine for server-side development.",
      gradient: "from-theme-medium-sage to-theme-mint"
    },
    {
      name: "Python",
      category: "AI/ML",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      description: "Versatile programming language perfect for AI, ML, and data science applications.",
      gradient: "from-theme-mint to-theme-cream"
    },
    {
      name: "TensorFlow",
      category: "AI/ML",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      description: "Open-source machine learning framework for developing and training ML models.",
      gradient: "from-theme-dark-sage to-theme-sage"
    },
    {
      name: "AWS",
      category: "Cloud",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
      description: "Comprehensive cloud computing platform offering scalable infrastructure services.",
      gradient: "from-theme-sage to-theme-cream"
    },
    {
      name: "Docker",
      category: "Cloud",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      description: "Containerization platform for developing, shipping, and running applications.",
      gradient: "from-theme-sage to-theme-medium-sage"
    },
    {
      name: "React Native",
      category: "Mobile",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description: "Framework for building native mobile apps using React and JavaScript.",
      gradient: "from-theme-dark-sage to-theme-mint"
    },
    {
      name: "Flutter",
      category: "Mobile",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      description: "Google's UI toolkit for building natively compiled applications for mobile.",
      gradient: "from-theme-jordy to-theme-periwinkle3"
    },
    {
      name: "Kubernetes",
      category: "Cloud",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
      description: "Container orchestration platform for automating deployment and scaling.",
      gradient: "from-theme-medium-sage to-theme-mint"
    },
    {
      name: "MongoDB",
      category: "Web Development",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      description: "NoSQL database program using JSON-like documents with optional schemas.",
      gradient: "from-theme-mint to-theme-cream"
    },
    {
      name: "Next.js",
      category: "Web Development",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      description: "React framework with hybrid static & server rendering, and many more features.",
      gradient: "from-theme-dark-sage to-theme-medium-sage"
    },
    {
      name: "PyTorch",
      category: "AI/ML",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      description: "Machine learning library based on the Torch library for Python applications.",
      gradient: "from-theme-dark-sage to-theme-sage"
    }
  ];

  const filteredTechnologies = activeCategory === 'All' 
    ? technologies 
    : technologies.filter(tech => tech.category === activeCategory);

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
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-theme-sage/90 via-theme-medium-sage/80 to-theme-dark-sage/90 text-theme-white dark:text-theme-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-theme-dark-sage to-theme-sage animate-gradient-x bg-clip-text text-transparent"
            whileHover={{ scale: 1.02 }}
          >
            Our Services & Technologies
          </motion.h1>
          <p className="text-xl text-theme-dark/80 dark:text-theme-cream/80 max-w-3xl mx-auto leading-relaxed">
            Comprehensive IT solutions powered by cutting-edge technologies
          </p>
        </motion.div>

        {/* Technology Filter System */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-center mb-8">
            <Filter className="w-6 h-6 text-theme-mint mr-3" />
            <h2 className="text-2xl font-bold text-white">Filter by Category</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-theme-sage to-theme-medium-sage animate-gradient-x text-theme-white shadow-glass'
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

        {/* Technology Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="wait">
            {filteredTechnologies.map((tech, index) => (
              <motion.div
                key={`${activeCategory}-${tech.name}`}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center hover:bg-white/10"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  rotateY: 10
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Technology Image */}
                <motion.div 
                  className="w-20 h-20 mx-auto mb-6 relative"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${tech.gradient} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                  <div className="relative w-full h-full bg-white/10 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/20">
                    <img 
                      src={tech.image} 
                      alt={tech.name}
                      className="w-12 h-12 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg items-center justify-center">
                      <Code className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </motion.div>

                {/* Technology Info */}
                <motion.h3 
                  className="text-xl font-bold text-theme-white dark:text-theme-cream mb-3 group-hover:text-theme-mint transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {tech.name}
                </motion.h3>
                
                <motion.div 
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 bg-gradient-to-r ${tech.gradient} text-white`}
                  whileHover={{ scale: 1.1 }}
                >
                  {tech.category}
                </motion.div>
                
                <p className="text-theme-dark/80 dark:text-theme-cream/80 text-sm leading-relaxed">
                  {tech.description}
                </p>

                {/* Hover Effect Overlay */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-r ${tech.gradient} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Services Overview */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-theme-dark-sage to-theme-sage animate-gradient-x bg-clip-text text-transparent">
              Our Core Services
            </h2>
            <p className="text-xl text-theme-dark/80 dark:text-theme-cream/80 max-w-3xl mx-auto">
              End-to-end solutions for your digital transformation journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: "Web Development",
                description: "Custom websites and web applications built with modern frameworks and best practices.",
                gradient: "from-blue-500 to-purple-500"
              },
              {
                icon: Smartphone,
                title: "Mobile Development",
                description: "Native and cross-platform mobile applications for iOS and Android platforms.",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: Cloud,
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure, migration, and DevOps automation services.",
                gradient: "from-cyan-500 to-blue-500"
              },
              {
                icon: Cpu,
                title: "AI & Machine Learning",
                description: "Intelligent solutions powered by artificial intelligence and machine learning.",
                gradient: "from-green-500 to-emerald-500"
              },
              {
                icon: Shield,
                title: "Cybersecurity",
                description: "Comprehensive security solutions to protect your business from digital threats.",
                gradient: "from-red-500 to-orange-500"
              },
              {
                icon: Database,
                title: "Data Analytics",
                description: "Transform your data into actionable insights with advanced analytics solutions.",
                gradient: "from-yellow-500 to-orange-500"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  scale: 1.05,
                  y: -10
                }}
                transition={{ 
                  duration: 0.5,
                  delay: index * 0.1
                }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <service.icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x rounded-3xl p-16 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-theme-jordy/20 to-theme-periwinkle3/20 rounded-3xl"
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
            <h2 className="text-4xl font-bold mb-6 text-white">Ready to Get Started?</h2>
            <p className="text-xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Let's discuss your project and find the perfect technology stack for your business needs.
            </p>
            <motion.button 
              className="bg-white text-theme-jordy font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl hover:shadow-white/25 flex items-center gap-3 mx-auto"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/contact'}
            >
              <span>Contact Us Now</span>
              <CheckCircle className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
