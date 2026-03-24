import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch(`https://formspree.io/f/xbdprddg`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formState)
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('idle');
        alert("Something went wrong. Please check your Formspree dashboard or try again.");
      }
    } catch (error) {
      setStatus('idle');
      alert("Error sending message. Check your connection.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-primary to-[#002d26] rounded-[60px] p-12 md:p-20 shadow-2xl relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="grid lg:grid-cols-5 gap-16 relative z-10 items-center">
            <div className="lg:col-span-2 text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-black font-heading leading-tight mb-8"
              >
                Get in <span className="text-gold">Touch</span> with Book Keepa.
              </motion.h2>
              <p className="text-xl opacity-80 mb-10 font-body leading-relaxed">
                Have questions or need custom solutions for your business? We're live and ready to hear from you.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="bg-white/10 p-3 rounded-2xl group-hover:bg-gold/20 transition-all duration-300">
                    <Send className="text-gold" />
                  </div>
                  <span className="text-lg font-bold">trykudiai@gmail.com</span>
                </div>
              </div>
            </div>
 
            <div className="lg:col-span-3">
              <motion.form
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="bg-white p-10 rounded-[40px] shadow-xl space-y-6"
              >
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 text-center"
                  >
                    <CheckCircle2 size={80} className="mx-auto text-vibrant-emerald mb-4" />
                    <h3 className="text-2xl font-black text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-600 font-body">Thank you for reaching out. We'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-2xl font-black text-primary mb-2">Send us a message</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Name</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-body"
                          placeholder="Your Name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Email</label>
                        <input
                          required
                          type="email"
                          className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-body"
                          placeholder="Email Address"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Message</label>
                      <textarea
                        required
                        rows="4"
                        className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-body resize-none"
                        placeholder="How can we help?"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      ></textarea>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={status === 'loading'}
                      className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-50"
                    >
                      {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </motion.button>
                  </>
                )}
              </motion.form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
