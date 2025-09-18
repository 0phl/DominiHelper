import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export const Sparkles = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const [sparkles, setSparkles] = useState<Array<{
    id: number;
    createdAt: number;
    size: number;
    style: any;
  }>>([]);
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (prefersReducedMotion) return;
    const generateSparkle = () => {
      const sparkle = {
        id: Math.random(),
        createdAt: Date.now(),
        size: Math.random() * 10 + 5,
        style: {
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%',
          zIndex: 2
        }
      };
      setSparkles([...sparkles, sparkle]);
    };
    let interval = setInterval(generateSparkle, 400);
    return () => clearInterval(interval);
  }, [sparkles, prefersReducedMotion]);
  useEffect(() => {
    const now = Date.now();
    const filteredSparkles = sparkles.filter(sparkle => {
      const delta = now - sparkle.createdAt;
      return delta < 1000;
    });
    if (filteredSparkles.length !== sparkles.length) {
      setSparkles(filteredSparkles);
    }
  }, [sparkles]);
  return <div ref={ref} className={`relative inline-block ${className}`} {...props}>
      {prefersReducedMotion ? null : <AnimatePresence>
          {sparkles.map(sparkle => <motion.span key={sparkle.id} className="absolute inline-block rounded-full bg-[#800000]/70" style={sparkle.style} initial={{
        opacity: 0,
        scale: 0
      }} animate={{
        opacity: 1,
        scale: 1
      }} exit={{
        opacity: 0
      }} transition={{
        duration: 0.8,
        ease: 'easeOut'
      }}>
              <svg width={sparkle.size} height={sparkle.size} viewBox="0 0 68 68" fill="none">
                <path d="M26.5 25.5C19.0043 33.3697 0 34 0 34C0 34 19.1013 35.3684 26.5 43.5C33.234 50.901 34 68 34 68C34 68 36.9884 50.7065 44.5 43.5C51.6431 36.647 68 34 68 34C68 34 51.6947 32.0939 44.5 25.5C36.5605 18.2235 34 0 34 0C34 0 33.6591 17.9837 26.5 25.5Z" fill="currentColor" />
              </svg>
            </motion.span>)}
        </AnimatePresence>}
      <span className="relative z-10">{children}</span>
    </div>;
};