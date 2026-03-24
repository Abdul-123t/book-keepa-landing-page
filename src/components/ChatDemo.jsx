import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCheck, MoreVertical, ChevronLeft, Plus, Camera, Mic, Info } from 'lucide-react';

const messages = [
  { sender: 'user', text: 'Hi! Just sold 3 shoes for 15k each', delay: 1000 },
  { sender: 'bot', text: 'Got it! Recorded 3 shoes sale total ₦45,000. Your total sales for today is now ₦120,500. Well done! 🚀', delay: 2000 },
  { sender: 'user', text: 'how much did i spend on electricity this month?', delay: 1500 },
  { sender: 'bot', text: 'Checking... You have spent ₦8,500 on electricity in May. Your monthly budget still has ₦3,500 left.', delay: 2500 },
  { sender: 'user', text: 'thank you!', delay: 1000 },
  { sender: 'bot', text: "You're welcome! Remember to record any expenses you made today. Keep growing! 📈", delay: 1500 }
];

const ChatDemo = () => {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= messages.length) {
      const resetTimeout = setTimeout(() => {
        setVisibleMessages([]);
        setIndex(0);
      }, 5000);
      return () => clearTimeout(resetTimeout);
    }

    const currentMsg = messages[index];
    
    const typingTimeout = setTimeout(() => {
      setIsTyping(true);
      
      const messageTimeout = setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, currentMsg]);
        setIndex((prev) => prev + 1);
      }, currentMsg.delay);

      return () => clearTimeout(messageTimeout);
    }, 1000);

    return () => clearTimeout(typingTimeout);
  }, [index]);

  return (
    <div className="relative group perspective-1000">
      {/* iPhone 16 Pro Frame */}
      <motion.div 
        initial={{ rotateY: -8, rotateX: 4 }}
        whileHover={{ rotateY: 0, rotateX: 0 }}
        className="relative w-[340px] h-[700px] bg-[#0a0a0a] rounded-[60px] p-[10px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] border-[1px] border-white/10 overflow-hidden transition-all duration-1000"
      >
        {/* Metal Bezel Edge */}
        <div className="absolute inset-0 rounded-[60px] border-[5px] border-[#2a2a2a] pointer-events-none z-50"></div>
        
        {/* Status Bar Content */}
        <div className="absolute top-0 left-0 right-0 h-10 z-[60] flex justify-between items-center px-10 text-[12px] font-bold text-black">
          <span>10:36</span>
          <div className="flex items-center gap-1.5 translate-y-1">
             <div className="flex gap-0.5 items-end h-3">
               <div className="w-0.5 h-1 bg-black rounded-full"></div>
               <div className="w-0.5 h-1.5 bg-black rounded-full"></div>
               <div className="w-0.5 h-2 bg-black rounded-full"></div>
               <div className="w-0.5 h-2.5 bg-black rounded-full"></div>
             </div>
             <span className="text-[10px]">62</span>
             <div className="w-5 h-2.5 border border-black/30 rounded-[3px] p-[1px] flex items-center">
               <div className="w-3/4 h-full bg-black rounded-[1px]"></div>
             </div>
          </div>
        </div>

        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-full z-[70] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#1b1b1b] mr-8"></div>
        </div>

        {/* Screen Content (WhatsApp) */}
        <div className="w-full h-full bg-[#efeae2] rounded-[52px] overflow-hidden flex flex-col relative pt-10">
          
          {/* Header */}
          <div className="bg-[#f0f2f5] p-3 border-b border-gray-200 flex justify-between items-center relative z-10">
            <div className="flex items-center gap-1">
              <ChevronLeft size={24} className="text-[#007aff]" />
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#075e54] flex items-center justify-center text-white font-black overflow-hidden shadow-inner">
                    BK
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900 leading-tight">Book Keepa Assistant</h4>
                  <p className="text-[10px] text-green-600 font-bold">Online</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pr-2">
              <Camera size={20} className="text-[#007aff]" />
              <Info size={20} className="text-[#007aff]" />
            </div>
          </div>

          {/* Chat Background Pattern */}
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat"></div>

          {/* Body */}
          <div className="flex-1 p-3 overflow-y-auto flex flex-col gap-2 scroll-smooth no-scrollbar relative z-10">
            <div className="self-center bg-[#d1e4f3] px-3 py-1 rounded-lg text-[10px] font-bold text-gray-600 mb-4 shadow-sm uppercase tracking-wider">Today</div>
            
            <AnimatePresence initial={false}>
              {visibleMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={`max-w-[85%] p-3 shadow-sm relative leading-relaxed overflow-hidden rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-[#dcf8c6] text-[#303030] self-end rounded-tr-none'
                      : 'bg-white text-[#303030] self-start rounded-tl-none'
                  }`}
                >
                  <p className="text-[13px] font-medium leading-[1.4]">{msg.text}</p>
                  <div className="flex justify-end gap-1 mt-1 items-end">
                    <span className="text-[9px] opacity-40 font-bold">11:45</span>
                    {msg.sender === 'user' && <CheckCheck size={14} className="text-[#34b7f1]" />}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white text-gray-800 self-start p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1 border border-gray-100"
              >
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-200"></span>
                </div>
              </motion.div>
            )}
          </div>

          {/* WhatsApp Toolbar */}
          <div className="bg-[#f0f2f5] p-3 pb-8 flex items-center gap-3 shrink-0 relative z-20">
            <Plus size={24} className="text-[#007aff]" />
            <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center justify-between border border-gray-200">
               <span className="text-gray-300 text-sm"></span>
               <div className="w-5 h-5 border border-gray-300 rounded-sm"></div>
            </div>
            <Camera size={24} className="text-[#007aff]" />
            <Mic size={24} className="text-[#007aff]" />
          </div>
        </div>
      </motion.div>
      
      {/* Decorative Blur Background */}
      <div className="absolute -z-10 bg-vibrant-emerald/10 w-[140%] h-[140%] blur-[120px] -top-[20%] -left-[20%] rounded-full opacity-60"></div>
    </div>
  );
};

export default ChatDemo;
