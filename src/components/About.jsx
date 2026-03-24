import React from 'react';
import { motion } from 'framer-motion';
import { Notebook, CheckCircle2, TrendingUp, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-black font-heading text-primary leading-tight mb-8">
              Why Book Keepa is <span className="text-vibrant-emerald">Live</span> & Ready for You.
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                Most Nigerian small business owners track their expenses manually in notebooks, which is slow, error-prone, and stressful. We created Book Keepa to change that forever.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                By bringing financial tracking directly to WhatsApp—a platform you already use—we've made business management as simple as sending a chat. No complex apps, no tech expertise required.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <TrendingUp className="text-vibrant-orange" />, text: "Automated Bookkeeping" },
                { icon: <CheckCircle2 className="text-vibrant-emerald" />, text: "Instant expense logging" },
                { icon: <ShieldCheck className="text-vibrant-sky" />, text: "Secure & Live today" },
                { icon: <Notebook className="text-vibrant-fuchsia" />, text: "No more paper loss" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 hover:border-primary/20 transition-all">
                  <div className="bg-white p-2 rounded-lg shadow-sm">{item.icon}</div>
                  <span className="font-bold text-gray-800">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-tr from-primary to-vibrant-emerald p-1 rounded-[50px] shadow-2xl">
              <div className="bg-[#002d26] rounded-[49px] p-12 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                
                <div className="relative z-10">
                  <span className="text-gold font-black uppercase tracking-[0.2em] text-xs mb-6 block">Founder's Mission</span>
                  <blockquote className="text-3xl font-black text-white leading-tight mb-10">
                    "I created Book Keepa to give every Nigerian small business owner a 'CFO in their pocket'. We're not just an app; we're your partner in growth."
                  </blockquote>
                  
                  <div className="flex items-center gap-6 border-t border-white/10 pt-8">
                    <div className="relative">
                      <div className="h-20 w-20 bg-gold rounded-full border-4 border-white/20 overflow-hidden shadow-xl flex items-center justify-center">
                        <img 
                          src="/assets/founder.jpg" 
                          alt="Hassan Abdulsatar Olamide" 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = "https://ui-avatars.com/api/?name=Hassan+Abdulsatar+Olamide&background=004d40&color=fff&size=200";
                          }}
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-vibrant-emerald p-1.5 rounded-full border-2 border-[#002d26]">
                        <CheckCircle2 size={14} className="text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-white uppercase tracking-tight">Hassan Abdulsatar Olamide</h4>
                      <p className="text-gold font-bold uppercase tracking-wider text-xs">Founder, Book Keepa</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Decorative patterns */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/20 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-vibrant-sky/20 rounded-full blur-3xl z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
