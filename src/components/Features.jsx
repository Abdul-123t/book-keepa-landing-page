import React from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Wallet, PieChart, MessageSquareCode } from 'lucide-react';

const features = [
  {
    icon: <FileEdit size={32} />,
    title: "Automated Bookkeeping",
    desc: "Just send a message like 'sold 2 shoes' and we do the heavy lifting. No more paper notebooks.",
    color: "bg-vibrant-emerald text-white",
    hover: "hover:shadow-emerald-200"
  },
  {
    icon: <Wallet size={32} />,
    title: "Expense Tracking",
    desc: "Record your expenses instantly on the go. Stay in control of your cash flow with real-time logging.",
    color: "bg-vibrant-orange text-white",
    hover: "hover:shadow-orange-200"
  },
  {
    icon: <PieChart size={32} />,
    title: "Financial Insights",
    desc: "Get automated daily & weekly reports. Understand your business trends without being a math expert.",
    color: "bg-vibrant-fuchsia text-white",
    hover: "hover:shadow-fuchsia-200"
  },
  {
    icon: <MessageSquareCode size={32} />,
    title: "WhatsApp Integration",
    desc: "No new apps to learn. Everything happens inside WhatsApp—English, Pidgin, Yoruba, or Hausa.",
    color: "bg-vibrant-sky text-white",
    hover: "hover:shadow-sky-200"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-12 h-1 bg-gold rounded-full"></span>
            <span className="text-vibrant-emerald font-black uppercase tracking-widest text-sm">Features</span>
            <span className="w-12 h-1 bg-gold rounded-full"></span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-heading text-primary leading-tight"
          >
            Built to help your business <span className="text-vibrant-emerald">grow</span>.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 transition-all ${feature.hover} hover:shadow-2xl cursor-pointer group`}
            >
              <div className={`w-16 h-16 ${feature.color} flex items-center justify-center rounded-2xl mb-6 transition-transform group-hover:rotate-6`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-primary mb-4">{feature.title}</h3>
              <p className="text-gray-600 font-body leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
