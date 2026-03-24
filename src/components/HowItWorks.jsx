import React from 'react';
import { motion } from 'framer-motion';
import ChatDemo from './ChatDemo';

const steps = [
  {
    num: "01",
    title: "Start a Conversation",
    desc: "Simply click the WhatsApp button to open a direct chat with Book Keepa. We're live and ready!",
    borderColor: "border-vibrant-emerald"
  },
  {
    num: "02",
    title: "Record Transactions",
    desc: "Type naturally: 'sold 5 bags' or 'paid 10k for rent'. Book Keepa understands you instantly.",
    borderColor: "border-vibrant-orange"
  },
  {
    num: "03",
    title: "Get Smart Insights",
    desc: "Receive daily summaries and financial growth tips directly in your WhatsApp chat.",
    borderColor: "border-vibrant-sky"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black font-heading text-primary leading-tight"
          >
            How to start with <span className="text-gold">Book Keepa</span> today.
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex gap-8 group"
              >
                <div className={`text-5xl font-black font-heading text-gray-100 group-hover:text-primary transition-colors`}>
                  {step.num}
                </div>
                <div className={`pl-8 border-l-4 ${step.borderColor} transition-all`}>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-lg text-gray-600 font-body leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <ChatDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
