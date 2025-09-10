// src/pages/About.jsx
import { motion } from 'framer-motion';
import { 
  Lightbulb,
  Rocket,
  Shield,
  Globe,
  TrendingUp,
  Code2,
  Server,
  Smartphone,
  Cloud,
  BarChart3,
  Lock,
  Headset,
  Clock,
  CheckCircle2,
  ArrowRight,
  Users,
  Award,
  Target,
  Eye
} from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { value: '10+', label: 'Years Experience', icon: Clock },
    { value: '500+', label: 'Projects Completed', icon: CheckCircle2 },
    { value: '200+', label: 'Happy Clients', icon: Users },
    { value: '50+', label: 'Expert Team Members', icon: Users },
  ];

  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies.',
      icon: Code2,
      color: 'from-theme-jordy to-theme-periwinkle3',
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications for iOS and Android.',
      icon: Smartphone,
      color: 'from-theme-purple to-theme-pink',
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable and secure cloud infrastructure services.',
      icon: Cloud,
      color: 'from-theme-periwinkle1 to-theme-yellow',
    },
    {
      title: 'Data Analytics',
      description: 'Actionable insights from your business data.',
      icon: BarChart3,
      color: 'from-theme-lavender1 to-theme-lavender2',
    },
    {
      title: 'Cybersecurity',
      description: 'Comprehensive protection for your digital assets.',
      icon: Shield,
      color: 'from-theme-purple to-theme-periwinkle3',
    },
    {
      title: 'IT Consulting',
      description: 'Expert guidance for your technology strategy.',
      icon: Headset,
      color: 'from-theme-alice to-theme-jordy',
    },
  ];

  const timeline = [
    {
      year: "2014",
      title: "Company Founded",
      description: "PPGN IT Solutions was established with a vision to transform businesses through technology.",
      icon: Rocket,
      color: "bg-theme-jordy"
    },
    {
      year: "2016",
      title: "First Major Milestone",
      description: "Reached 50+ successful projects and expanded our team of expert developers.",
      icon: TrendingUp,
      color: "bg-theme-purple"
    },
    {
      year: "2018",
      title: "Cloud Solutions Launch",
      description: "Introduced comprehensive cloud migration and infrastructure services.",
      icon: Globe,
      color: "bg-theme-periwinkle3"
    },
    {
      year: "2020",
      title: "AI & ML Integration",
      description: "Added artificial intelligence and machine learning capabilities to our service portfolio.",
      icon: Lightbulb,
      color: "bg-theme-yellow"
    },
    {
      year: "2022",
      title: "Cybersecurity Division",
      description: "Launched dedicated cybersecurity services to protect businesses in the digital age.",
      icon: Shield,
      color: "bg-theme-lavender1"
    },
    {
      year: "2024",
      title: "500+ Projects Delivered",
      description: "Celebrating a decade of innovation with over 500 successful projects and 200+ happy clients.",
      icon: Award,
      color: "bg-theme-pink"
    }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We embrace creativity and are always looking for new ways to solve problems.',
      icon: Lightbulb,
      color: 'from-theme-jordy to-theme-alice'
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest quality in everything we do, delivering exceptional results.',
      icon: Award,
      color: 'from-theme-purple to-theme-periwinkle1'
    },
    {
      title: 'Integrity',
      description: 'We conduct our business with honesty, transparency, and ethical practices.',
      icon: Shield,
      color: 'from-theme-lavender1 to-theme-lavender2'
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships.',
      icon: Users,
      color: 'from-theme-orange to-theme-yellow'
    },
    {
      title: 'Customer Focus',
      description: "We are committed to understanding and exceeding our clients' expectations.",
      icon: Headset,
      color: 'from-theme-pink to-theme-purple'
    },
    {
      title: 'Continuous Learning',
      description: 'We are always learning and improving to stay ahead in a rapidly changing industry.',
      icon: TrendingUp,
      color: 'from-theme-alice to-theme-jordy'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      {/* Scroll to top on route change */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-br from-theme-jordy to-theme-periwinkle3 text-white overflow-hidden animate-gradient-x">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDQ1KSI+PHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')]"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white/90 border border-white/20"
              >
                About Our Company
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
                Innovating Technology Solutions
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                Empowering businesses through cutting-edge technology and innovative solutions since 2014.
                We transform ideas into reality with our expertise and passion for technology.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-10">
                <Link 
                  to="/contact" 
                  className="theme-button flex items-center gap-2 group"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/portfolio" 
                  className="theme-button-outline"
                >
                  View Our Work
                </Link>
              </div>
            </motion.div>
          </div>
          
          {/* Stats Section */}
          <div className="container mx-auto px-4 mt-16 md:mt-24 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className="text-gray-200">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Services */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1 text-sm font-semibold text-theme-jordy bg-theme-jordy/10 rounded-full mb-4">
                  What We Offer
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-jordy to-theme-periwinkle3">Services</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 mx-auto rounded-full"></div>
              </motion.div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div 
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:-translate-y-2"
                >
                  <div className={`w-14 h-14 rounded-lg mb-6 flex items-center justify-center bg-gradient-to-br ${service.color} text-white`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
                  <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link 
                to="/services" 
                className="theme-button inline-flex items-center rounded-full"
              >
                Explore All Services
                <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Our Journey */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1 text-sm font-semibold text-theme-jordy bg-theme-jordy/10 rounded-full mb-4">
                  Our Journey
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-jordy to-theme-periwinkle3">Achievements</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 mx-auto rounded-full"></div>
              </motion.div>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 w-1 h-full bg-gradient-to-b from-theme-jordy to-theme-purple transform -translate-x-1/2"></div>
              
              {/* Timeline items */}
              <div className="space-y-16 md:space-y-24">
                {timeline.map((item, index) => (
                  <div 
                    key={index} 
                    className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className={`w-full md:w-5/12 px-4 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <motion.div 
                        className={`p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 ${
                          index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                        }`}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ 
                          y: -5,
                          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                        }}
                      >
                        <div className="flex items-start">
                          <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${item.color} flex items-center justify-center text-white mr-4`}>
                            <item.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.year}</span>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">{item.title}</h3>
                          </div>
                        </div>
                        <p className="mt-4 text-gray-600 dark:text-gray-300">{item.description}</p>
                        
                        {/* Decorative elements */}
                        {index % 2 === 0 ? (
                          <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-800 rotate-45 hidden md:block"></div>
                        ) : (
                          <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-800 rotate-45 hidden md:block"></div>
                        )}
                      </motion.div>
                    </div>
                    
                    {/* Year marker for mobile */}
                    <div className="md:hidden w-full text-center my-4">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${item.color} text-white text-lg font-bold`}>
                        {item.year}
                      </div>
                    </div>
                    
                    {/* Year marker for desktop */}
                    <div className="hidden md:flex items-center justify-center w-20 h-20 rounded-full bg-white dark:bg-gray-800 border-4 border-theme-jordy text-theme-jordy text-xl font-bold absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 shadow-lg hover:shadow-theme-purple/30 transition-all duration-300">
                      {item.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1 text-sm font-semibold text-theme-jordy bg-theme-jordy/10 rounded-full mb-4">
                  Our Values
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-jordy to-theme-periwinkle3">Principles</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 mx-auto rounded-full"></div>
              </motion.div>
            </div>
          
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div 
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-gray-50 dark:bg-gray-800 p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
                >
                  <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${value.color} text-white`}>
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your project?</h2>
              <p className="text-xl text-gray-200 mb-8">
                Let's work together to bring your ideas to life. Contact us today for a free consultation.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/contact" 
                  className="px-8 py-4 bg-white text-theme-jordy font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 group"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/portfolio" 
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                >
                  View Our Work
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x rounded-3xl p-12 md:p-16 relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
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
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block mb-8"
                >
                  <Rocket className="w-16 h-16 mx-auto text-white" />
                </motion.div>
                <h2 className="text-4xl font-bold mb-6 text-white">Ready to Work Together?</h2>
                <p className="text-xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed">
                  Let's discuss how we can help transform your business with our innovative solutions and expertise.
                </p>
                <motion.button 
                  className="bg-white text-theme-jordy font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl hover:shadow-white/25"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 25px 50px rgba(255, 255, 255, 0.3)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  Get in Touch
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default About;
