import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-white/10 pb-16">
          <div className="text-center md:text-left">
            <a href="#hero" className="flex items-center gap-3 justify-center md:justify-start mb-6">
              <img src="/assets/logo.png" alt="Book Keepa" className="h-12 w-12" />
              <span className="text-3xl font-black font-heading tracking-tight text-white">
                Book Keepa
              </span>
            </a>
            <p className="max-w-md text-white/70 text-lg leading-relaxed font-body font-semibold">
              Empowering Nigerian small business owners with simple, secure, and smart financial tools. Reclaiming your peace of mind, one chat at a time.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="font-black text-gold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
              <ul className="space-y-4 font-bold text-white/60">
                <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-gold mb-6 uppercase tracking-widest text-sm">Product</h4>
              <ul className="space-y-4 font-bold text-white/60">
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 font-bold text-sm">
          <p>© 2026 Book Keepa. All rights reserved. Empowerment through financial clarity.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
