import React, { useState } from 'react';
import { Mail, Phone, Code2, Send, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5 text-brand-primary" />,
      label: 'Email',
      value: 'ganapathirajan06@gmail.com',
      href: 'mailto:ganapathirajan06@gmail.com'
    },
    {
      icon: <Phone className="h-5 w-5 text-brand-secondary" />,
      label: 'Phone',
      value: '9363926952',
      href: 'tel:9363926952'
    },
    {
      icon: <Linkedin className="h-5 w-5 text-blue-400" />,
      label: 'LinkedIn',
      value: 'ganapathi-rajan-g-5824b2375',
      href: 'https://www.linkedin.com/in/ganapathi-rajan-g-5824b2375'
    },
    {
      icon: <Code2 className="h-5 w-5 text-yellow-500" />,
      label: 'LeetCode',
      value: 'Ganapathi_Rajan_G',
      href: 'https://leetcode.com/u/Ganapathi_Rajan_G/'
    },
    {
      icon: <Github className="h-5 w-5 text-white" />,
      label: 'GitHub',
      value: 'GanapathiRajanG',
      href: 'https://github.com/GanapathiRajanG'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Auto-hide success modal
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950/10">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-primary/5 blur-[120px]"></div>

      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-800 mb-4">Let's Connect</h3>
              <p className="text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed mb-6">
                Have an internship opportunity, a project proposal, or just want to say hi? I'm always open to discussing web development, data analysis, and software engineering. Drop me a line!
              </p>

              {/* Direct Details list */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-3 rounded-xl border border-slate-900 bg-slate-950/40 hover:border-brand-primary/30 hover:bg-slate-900/40 dark:border-slate-900 dark:bg-slate-950/40 dark:hover:border-brand-primary/30 dark:hover:bg-slate-900/40 light:border-slate-200 light:bg-slate-50 light:hover:bg-slate-100 transition-all duration-300 group"
                  >
                    <div className="p-2 bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-lg group-hover:bg-brand-primary/10 transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-500 block">{info.label}</span>
                      <span className="text-sm font-semibold text-gray-200 dark:text-gray-200 light:text-slate-700 break-all">{info.value}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8 border border-slate-800 relative">
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white text-white dark:text-white light:text-slate-800 border ${
                      formErrors.name ? 'border-rose-500' : 'border-slate-800 dark:border-slate-800 light:border-slate-200'
                    } focus:outline-none focus:border-brand-primary transition-colors`}
                    placeholder="Enter your name"
                  />
                  {formErrors.name && (
                    <span className="text-xs text-rose-500 font-semibold">{formErrors.name}</span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white text-white dark:text-white light:text-slate-800 border ${
                      formErrors.email ? 'border-rose-500' : 'border-slate-800 dark:border-slate-800 light:border-slate-200'
                    } focus:outline-none focus:border-brand-primary transition-colors`}
                    placeholder="Enter your email"
                  />
                  {formErrors.email && (
                    <span className="text-xs text-rose-500 font-semibold">{formErrors.email}</span>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white text-white dark:text-white light:text-slate-800 border ${
                      formErrors.message ? 'border-rose-500' : 'border-slate-800 dark:border-slate-800 light:border-slate-200'
                    } focus:outline-none focus:border-brand-primary transition-colors`}
                    placeholder="Type your message here..."
                  ></textarea>
                  {formErrors.message && (
                    <span className="text-xs text-rose-500 font-semibold">{formErrors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/30 transition-all select-none disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4.5 w-4.5" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Success Notification Modal */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-slate-950/95 dark:bg-slate-950/95 light:bg-white/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20"
                  >
                    <CheckCircle className="h-16 w-16 text-emerald-400 mb-4 animate-bounce" />
                    <h4 className="text-2xl font-bold text-white dark:text-white light:text-slate-800 mb-2">Message Sent Successfully!</h4>
                    <p className="text-sm text-gray-400 dark:text-gray-400 light:text-slate-500 max-w-sm">
                      Thank you for reaching out, Ganapathi Rajan G will get back to you shortly.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-6 px-5 py-2 border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900 dark:bg-slate-900 light:bg-slate-50 rounded-lg text-xs font-mono text-gray-300 dark:text-gray-300 light:text-slate-700"
                    >
                      Close Window
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
