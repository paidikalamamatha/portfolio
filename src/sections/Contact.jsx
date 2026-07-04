import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import data from '../data/portfolioData.json';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loadingToast = toast.loading('Sending transmission...');

    // EmailJS credentials placeholders
    const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
    const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
    const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';

    try {
      if (
        SERVICE_ID === 'YOUR_EMAILJS_SERVICE_ID' ||
        TEMPLATE_ID === 'YOUR_EMAILJS_TEMPLATE_ID' ||
        PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY'
      ) {
        // Credential placeholder demo fallback (simulates actual service)
        await new Promise((resolve) => setTimeout(resolve, 1500));
        toast.dismiss(loadingToast);
        toast.success(
          <span>
            <strong>Message Sent! (Demo Mode)</strong>
            <br />
            Configure EmailJS keys in <code>Contact.jsx</code>.
          </span>,
          { duration: 5000 }
        );
      } else {
        // Send actual EmailJS request
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_name: data.personal.name
          },
          PUBLIC_KEY
        );
        toast.dismiss(loadingToast);
        toast.success('Message transmitted successfully!');
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      toast.dismiss(loadingToast);
      toast.error('Transmission failed. Please check configurations.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] rounded-full bg-[#6C63FF]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            08 . Secure Connection
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Get In Touch
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact Cards & Google Maps */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Contact details */}
            <div className="glass-card rounded-2xl p-6 border border-slate-500/10 shadow-xl space-y-5">
              <h3 className="text-lg font-display font-bold text-slate-100">Contact Details</h3>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center space-x-3.5 text-xs md:text-sm text-slate-300">
                  <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-0.5">Email</h5>
                    <a href={`mailto:${data.personal.email}`} className="hover:text-primary transition-colors font-medium">
                      {data.personal.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-3.5 text-xs md:text-sm text-slate-300">
                  <div className="p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-0.5">Phone</h5>
                    <a href={`tel:${data.personal.phone.replace(/ /g, '')}`} className="hover:text-secondary transition-colors font-medium">
                      {data.personal.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-3.5 text-xs md:text-sm text-slate-300">
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-0.5">Location</h5>
                    <span className="font-medium">{data.personal.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="glass-card rounded-2xl border border-slate-500/10 overflow-hidden shadow-xl h-60 relative">
              <iframe
                title="Google Maps Location - Nandyal"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.7570222041235!2d78.47466837592473!3d15.484196155106198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5e2f7b8c2c1fb%3A0xe9ccb249b6b7a0d4!2sNandyal%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 filter invert opacity-80"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl border border-slate-500/10 p-6 md:p-8 shadow-2xl relative h-full flex flex-col justify-center">
              <h3 className="text-lg font-display font-bold text-slate-100 mb-6">Send a Message</h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-primary/50 transition-colors font-mono"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-primary/50 transition-colors font-mono"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-primary/50 transition-colors font-mono"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Message Body</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-primary/50 transition-colors font-mono resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="font-mono text-xs animate-pulse tracking-widest uppercase">Processing Request...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send size={14} className="ml-1.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
