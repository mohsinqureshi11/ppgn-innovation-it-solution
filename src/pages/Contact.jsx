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
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-theme-lavender1 via-theme-alice to-white animate-gradient-x">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl sm:text-5xl font-bold font-heading bg-gradient-to-r from-theme-jordy via-theme-purple to-theme-periwinkle1 bg-clip-text text-transparent animate-gradient-x mb-4">
            Get In Touch!
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to transform your business with cutting-edge technology? Let's discuss your project and find the perfect solution.
          </p>
        </div>

        {/* Quick Contact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover" data-aos="fade-up" data-aos-delay="100">
            <div className="w-16 h-16 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 rounded-full flex items-center justify-center mx-auto mb-4 animate-gradient-x">
              <Building className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-theme-jordy mb-2">3+</h3>
            <p className="text-gray-600">Office Locations</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover" data-aos="fade-up" data-aos-delay="200">
            <div className="w-16 h-16 bg-gradient-to-r from-theme-purple to-theme-pink rounded-full flex items-center justify-center mx-auto mb-4 animate-gradient-x">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-theme-purple mb-2">50+</h3>
            <p className="text-gray-600">Expert Team</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover" data-aos="fade-up" data-aos-delay="300">
            <div className="w-16 h-16 bg-gradient-to-r from-theme-periwinkle1 to-theme-periwinkle3 rounded-full flex items-center justify-center mx-auto mb-4 animate-gradient-x">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-theme-periwinkle3 mb-2">24/7</h3>
            <p className="text-gray-600">Support Available</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover" data-aos="fade-up" data-aos-delay="400">
            <div className="w-16 h-16 bg-gradient-to-r from-theme-yellow to-theme-orange rounded-full flex items-center justify-center mx-auto mb-4 animate-gradient-x">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-theme-orange mb-2">&lt; 24hrs</h3>
            <p className="text-gray-600">Response Time</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8" data-aos="fade-right">
              <h2 className="text-2xl font-bold font-heading text-theme-jordy mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200"
                    placeholder="+91 98765 43210"
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200"
                    placeholder="Your company name"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Service Required
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-jordy focus:border-theme-jordy transition-colors duration-200 resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full theme-button py-4 flex items-center justify-center gap-2 font-medium text-lg shadow-xl"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="space-y-6" data-aos="fade-left">
            {/* Quick Contact */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold font-heading text-theme-jordy mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 rounded-full flex items-center justify-center flex-shrink-0 animate-gradient-x">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">+91 22 1234 5678</p>
                    <p className="text-sm text-gray-600">24/7 Support</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-theme-purple to-theme-pink rounded-full flex items-center justify-center flex-shrink-0 animate-gradient-x">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">info@ppgn-itsolution.com</p>
                    <p className="text-sm text-gray-600">General Inquiries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold font-heading text-theme-jordy mb-4">Follow Us</h3>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="#" 
                  className="flex items-center space-x-2 p-3 bg-theme-jordy hover:bg-theme-periwinkle3 rounded-lg text-white transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                
                <a 
                  href="#" 
                  className="flex items-center space-x-2 p-3 bg-theme-purple hover:bg-theme-pink rounded-lg text-white transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                  <span className="text-sm">Twitter</span>
                </a>
                
                <a 
                  href="#" 
                  className="flex items-center space-x-2 p-3 bg-theme-pink hover:bg-theme-orange rounded-lg text-white transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm">Instagram</span>
                </a>

                <a 
                  href="#" 
                  className="flex items-center space-x-2 p-3 bg-gray-800 hover:bg-gray-900 rounded-lg text-white transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                  <span className="text-sm">GitHub</span>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-r from-theme-jordy to-theme-purple rounded-xl p-6 text-white animate-gradient-x">
              <h3 className="text-lg font-bold font-heading mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mb-16">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-bold font-heading text-gradient mb-4">Our Office Locations</h2>
            <p className="text-xl text-gray-600">Visit us at any of our convenient locations across India</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 card-hover border-l-4 border-theme-jordy"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                  index === 0 ? 'bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x' : index === 1 ? 'bg-gradient-to-r from-theme-purple to-theme-pink animate-gradient-x' : 'bg-gradient-to-r from-theme-pink to-theme-orange animate-gradient-x'
                }`}>
                  <Building className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold font-heading text-center mb-4 text-theme-jordy">{office.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-600 text-sm whitespace-pre-line">{office.address}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{office.phone}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{office.email}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-theme-purple to-theme-pink rounded-2xl p-12 text-white animate-gradient-x" data-aos="fade-up">
          <h2 className="text-3xl font-bold font-heading mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Let's discuss how PPGN IT Solution can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="theme-button px-8 py-4 text-lg shadow-xl">
              Schedule a Call
            </button>
            <button className="btn-outline border-white text-white hover:bg-white hover:text-theme-purple px-8 py-4 text-lg">
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
