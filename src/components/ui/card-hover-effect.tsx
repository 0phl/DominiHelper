import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { AnimatePresence, motion } from 'framer-motion';
export const CardHoverEffect = ({
  items,
  className
}: {
  items: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  className?: string;
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-10 gap-4', className)}>
      {items.map((item, idx) => <div key={idx} className="relative group block p-2 h-full w-full" onMouseEnter={() => setHoveredIndex(idx)} onMouseLeave={() => setHoveredIndex(null)}>
          <AnimatePresence>
            {hoveredIndex === idx && <motion.span className="absolute inset-0 h-full w-full bg-[#800000]/[0.08] block rounded-lg" layoutId="hoverBackground" initial={{
          opacity: 0
        }} animate={{
          opacity: 1,
          transition: {
            duration: 0.15
          }
        }} exit={{
          opacity: 0,
          transition: {
            duration: 0.15,
            delay: 0.2
          }
        }} />}
          </AnimatePresence>
          <div className="rounded-md h-full w-full p-6 border border-gray-200 relative z-10 bg-white overflow-hidden group-hover:border-[#800000]/50 transition duration-300">
            <div className="relative z-10">
              <div className="p-3 rounded-full bg-[#800000]/10 w-fit mb-5 text-[#800000]">
                {item.icon}
              </div>
              <h4 className="text-xl font-semibold text-[#800000] tracking-tight mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 tracking-tight leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </div>)}
    </div>;
};