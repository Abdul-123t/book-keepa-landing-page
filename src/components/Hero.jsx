import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Rocket, Zap, BarChart3 } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-primary via-[#003d33] to-[#002d26] text-white">
      {/* Professional Mesh Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,215,0,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(0,122,255,0.05)_0%,transparent_50%)]"></div>
        
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-gold/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-primary/30 rounded-full blur-[150px]" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 mb-6 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-vibrant-emerald animate-pulse"></span>
            <span className="text-sm font-bold tracking-wide uppercase text-vibrant-emerald">Book Keepa is Live Now!</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black font-heading leading-tight mb-6">
            Your Smart <span className="text-gold">WhatsApp</span> Business Assistant.
          </h1>
          
          <p className="text-xl md:text-2xl opacity-90 mb-10 font-body leading-relaxed max-w-xl">
            Track sales, manage expenses, and get instant financial insights. Simple, secure, and built for Nigerian entrepreneurs.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/234XXXXXXXXXX"
              className="group relative overflow-hidden bg-gold text-primary px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(255,215,0,0.4)] transition-all hover:shadow-gold/60"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <MessageCircle size={26} className="group-hover:rotate-12 transition-transform" />
              Try It Out
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#how-it-works"
              className="bg-white/5 hover:bg-white/10 border border-white/20 px-10 py-5 rounded-2xl font-black text-xl text-center backdrop-blur-md transition-all hover:border-white/40"
            >
              How It Works
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 glass p-4 rounded-[40px] shadow-2xl border-white/10">
            <img src="/assets/hero-bg.jpg" alt="Book Keepa in action" className="rounded-[30px] w-full" />
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-vibrant-orange p-5 rounded-3xl shadow-xl border border-white/20"
            >
              <Zap size={32} />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-vibrant-fuchsia p-5 rounded-3xl shadow-xl border border-white/20"
            >
              <BarChart3 size={32} />
            </motion.div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full z-0"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full z-0"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
