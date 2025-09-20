import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Lightbulb, GraduationCap } from 'lucide-react';
export const HowItWorks = () => {
  const steps = [{
    icon: <MessageSquare className="w-10 h-10" />,
    title: 'Ask Your Question',
    description: 'Type your academic question or request into the DominiHelper chat interface.'
  }, {
    icon: <Lightbulb className="w-10 h-10" />,
    title: 'Get Instant Answers',
    description: 'Receive immediate, accurate responses powered by advanced AI technology.'
  }, {
    icon: <GraduationCap className="w-10 h-10" />,
    title: 'Excel in Your Studies',
    description: 'Use the insights and assistance to improve your academic performance.'
  }];
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  return <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How <span className="text-[#800000]">DominiHelper</span> Works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Getting the academic support you need is simple and straightforward
            with our AI assistant.
          </p>
        </div>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{
        once: true,
        amount: 0.3
      }}>
          {steps.map((step, index) => <motion.div key={index} className="relative" variants={itemVariants}>
              <div className="bg-white rounded-lg p-8 border border-gray-200 shadow-sm h-full flex flex-col items-center text-center hover:border-[#800000]/50 transition-colors group">
                <div className="w-16 h-16 rounded-full bg-[#800000]/10 flex items-center justify-center text-[#800000] mb-6 group-hover:bg-[#800000] group-hover:text-white transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < steps.length - 1 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#800000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>}
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-[#800000] text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>
              </div>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
};