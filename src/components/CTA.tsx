import React from 'react';
import { AnimatedButton } from './ui/animated-button';
import { motion } from 'framer-motion';
export const CTA = ({
  onChatOpen
}: {
  onChatOpen: () => void;
}) => {
  return <section className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#800000]/5 rounded-full"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#800000]/5 rounded-full"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#800000] to-[#600000] rounded-2xl p-10 md:p-16 shadow-xl">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Academic Journey?
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of St. Dominic College students already using
              DominiHelper to improve their grades, stay organized, and make the
              most of their college experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton className="w-full sm:w-auto" onClick={onChatOpen}>
                Get Started Now
              </AnimatedButton>
              <button className="px-6 py-3 bg-white/10 text-white rounded-md hover:bg-white/20 transition-colors w-full sm:w-auto">
                Schedule a Demo
              </button>
            </div>
            <p className="mt-6 text-white/80 text-sm">
              No registration required. Start chatting instantly.
            </p>
          </motion.div>
        </div>
      </div>
    </section>;
};