import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "Why do I need to use Book Keepa?",
    a: "Most Nigerian business owners lose track of their profits because of manual errors in paper notebooks. Book Keepa gives you 100% accuracy, instant daily reports, and the peace of mind that your records are safe on WhatsApp forever."
  },
  {
    q: "What is Book Keepa?",
    a: "Book Keepa is a WhatsApp-based business manager designed for Nigerian entrepreneurs. It helps you track sales and expenses using simple chat messages."
  },
  {
    q: "How do I start using it?",
    a: "Simply click the 'Try It Out' button to open a message. Send 'Hi' and Book Keepa will guide you through a 2-minute setup."
  },
  {
    q: "Is my data secure?",
    a: "Yes. Book Keepa uses enterprise-grade security to ensure your business records are private and encrypted. Your privacy is our priority."
  },
  {
    q: "Which languages do you support?",
    a: "We support English, Pidgin, Yoruba, and Hausa. We want every business owner to feel comfortable using Book Keepa."
  },
  {
    q: "Is Book Keepa live now?",
    a: "Yes! Book Keepa is live and ready to help you simplify your business finances today."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 px-4">
          <h2 className="text-4xl md:text-5xl font-black font-heading text-primary leading-tight mb-4 text-center">
            Frequently Asked <span className="text-vibrant-fuchsia">Questions</span>.
          </h2>
          <p className="text-lg text-gray-600 font-body text-center mx-auto max-w-2xl px-4">
            Everything you need to know about starting your journey with Book Keepa.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center transition-colors hover:bg-gray-50"
              >
                <span className="text-lg font-black text-gray-900 pr-4">{faq.q}</span>
                <div className={`shrink-0 transition-transform duration-300 ${activeIndex === i ? 'rotate-180' : ''}`}>
                  {activeIndex === i ? <Minus className="text-primary" /> : <Plus className="text-primary" />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 text-gray-600 font-body leading-relaxed border-t border-gray-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
