import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, Phone, Send, Twitter, Linkedin, Instagram, Github, Clock, Building, Users, MessageSquare, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const services = [
    'Web Development',
    'Mobile App Development', 
    'Cloud Solutions',
    'Digital Marketing',
    'IT Consulting',
    'Cybersecurity',
    'Other'
  ];

  const offices = [
    {
      title: 'Head Office - Mumbai',
      address: '123 Tech Hub, Bandra Kurla Complex\nMumbai, Maharashtra 400051',
      phone: '+91 22 1234 5678',
      email: 'mumbai@ppgn-itsolution.com'
    },
    {
      title: 'Bangalore Office', 
      address: '456 Innovation Center, Electronic City\nBangalore, Karnataka 560100',
      phone: '+91 80 9876 5432',
      email: 'bangalore@ppgn-itsolution.com'
    },
    {
      title: 'Delhi Office',
      address: '789 Business Park, Cyber City\nGurgaon, Haryana 122002', 
      phone: '+91 124 555 0123',
      email: 'delhi@ppgn-itsolution.com'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl sm:text-5xl font-bold font-heading text-primary mb-4">
            Get In Touch!
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Ready to transform your business with cutting-edge technology? Let's discuss your project and find the perfect solution.
          </p>
        </div>

        {/* Quick Contact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center p-6 card bg-surface rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="100">
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">3+</h3>
            <p className="text-text-secondary">Office Locations</p>
          </div>
          <div className="text-center p-6 card bg-surface rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
            <div className="w-16 h-16 bg-secondary/10 dark:bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-2">50+</h3>
            <p className="text-text-secondary">Expert Team</p>
          </div>
          <div className="text-center p-6 card bg-surface rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="300">
            <div className="w-16 h-16 bg-accent/10 dark:bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-accent mb-2">24/7</h3>
            <p className="text-text-secondary">Support Available</p>
          </div>
          <div className="text-center p-6 card bg-surface rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="400">
            <div className="w-16 h-16 bg-warning/10 dark:bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-warning" />
            </div>
            <h3 className="text-2xl font-bold text-warning mb-2">&lt; 24hrs</h3>
            <p className="text-text-secondary">Response Time</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700" data-aos="fade-right">
              <h2 className="text-2xl font-bold font-heading text-primary mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 98765 43210"
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="form-label">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your company name"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="form-label">
                  Service Required
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="form-input resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>
              
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn btn-primary py-4 flex items-center justify-center gap-2 font-medium text-lg"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="space-y-6" data-aos="fade-left">
            {/* Quick Contact */}
            <div className="card p-6">
              <h3 className="text-lg font-bold font-heading text-primary mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">+91 22 1234 5678</p>
                    <p className="text-sm text-text-secondary">24/7 Support</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary/10 dark:bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">info@ppgn-itsolution.com</p>
                    <p className="text-sm text-text-secondary">General Inquiries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="card p-6">
              <h3 className="text-lg font-bold font-heading text-primary mb-4">Follow Us</h3>
              <div className="grid grid-cols-2 gap-3">
                <motion.a 
                  href="#" 
                  whileHover={{ y: -2 }}
                  className="flex items-center space-x-2 p-3 bg-primary/10 hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 rounded-lg text-primary dark:text-primary-light transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </motion.a>
                
                <motion.a 
                  href="#" 
                  whileHover={{ y: -2 }}
                  className="flex items-center space-x-2 p-3 bg-secondary/10 hover:bg-secondary/20 dark:bg-secondary/20 dark:hover:bg-secondary/30 rounded-lg text-secondary dark:text-secondary-light transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                  <span className="text-sm font-medium">Twitter</span>
                </motion.a>
                
                <motion.a 
                  href="#" 
                  whileHover={{ y: -2 }}
                  className="flex items-center space-x-2 p-3 bg-accent/10 hover:bg-accent/20 dark:bg-accent/20 dark:hover:bg-accent/30 rounded-lg text-accent dark:text-accent-light transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm font-medium">Instagram</span>
                </motion.a>

                <motion.a 
                  href="#" 
                  whileHover={{ y: -2 }}
                  className="flex items-center space-x-2 p-3 bg-gray-800/10 hover:bg-gray-800/20 dark:bg-gray-200/10 dark:hover:bg-gray-200/20 rounded-lg text-gray-800 dark:text-gray-200 transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                  <span className="text-sm font-medium">GitHub</span>
                </motion.a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-r from-primary/90 to-primary/70 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold font-heading mb-4">Business Hours</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-white/90">Mon - Fri</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="h-px bg-white/20"></div>
                <div className="flex justify-between items-center">
                  <span className="text-white/90">Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="h-px bg-white/20"></div>
                <div className="flex justify-between items-center">
                  <span className="text-white/90">Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mb-16">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-bold font-heading text-primary mb-4">Our Office Locations</h2>
            <p className="text-xl text-text-secondary">Visit us at any of our convenient locations across India</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => {
              const borderColors = [
                'border-l-primary',
                'border-l-secondary',
                'border-l-accent'
              ];
              const bgColors = [
                'bg-primary/5 dark:bg-primary/10',
                'bg-secondary/5 dark:bg-secondary/10',
                'bg-accent/5 dark:bg-accent/10'
              ];
              
              return (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className={`card p-8 border-l-4 ${borderColors[index % 3]} ${bgColors[index % 3]}`}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${bgColors[index % 3].replace('bg-', 'bg-').replace('/5', '/20')}`}>
                    <Building className={`w-8 h-8 ${
                      index === 0 ? 'text-primary' : 
                      index === 1 ? 'text-secondary' : 'text-accent'
                    }`} />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-center mb-4 text-primary">{office.title}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-text-secondary mt-1 flex-shrink-0" />
                      <p className="text-text-secondary text-sm whitespace-pre-line">{office.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-text-secondary/80 flex-shrink-0" />
                      <a href={`tel:${office.phone.replace(/\D/g, '')}`} className="text-text-secondary text-sm hover:text-primary transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-text-secondary/80 flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="text-text-secondary text-sm hover:text-primary transition-colors break-all">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-secondary to-primary rounded-2xl p-8 md:p-12 text-white"
        >
          <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg md:text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Let's discuss how PPGN IT Solution can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="btn bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-medium"
            >
              Schedule a Call
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="btn border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-medium"
            >
              View Portfolio
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
