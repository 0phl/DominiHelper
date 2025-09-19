import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
export const TextRevealCard = ({
  text,
  revealText,
  children,
  className
}: {
  text: string;
  revealText: string;
  children?: React.ReactNode;
  className?: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !containerRef.current) return;
    const {
      clientX,
      clientY
    } = e;
    const {
      left,
      top,
      width,
      height
    } = containerRef.current.getBoundingClientRect();
    const posX = clientX - left;
    const posY = clientY - top;
    const x = posX / width - 0.5;
    const y = posY / height - 0.5;
    containerRef.current.style.transform = `perspective(1000px) rotateX(${y * 10}deg) rotateY(${-x * 10}deg)`;
  };
  const handleMouseLeave = () => {
    setIsHovered(false);
    if (containerRef.current) {
      containerRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };
  return <div ref={containerRef} className={cn('w-full p-6 bg-white rounded-lg border border-gray-200 shadow-sm transition-all duration-300', className)} onMouseEnter={() => setIsHovered(true)} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="relative flex flex-col justify-between h-full">
        <div>
          <div className="relative z-10 mb-4">
            <div className="text-base text-neutral-600 font-medium">{text}</div>
            <div className="mt-1 text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#800000] to-[#ff5757]">
              {revealText}
            </div>
          </div>
          <div className="min-h-32 rounded-lg">{children}</div>
        </div>
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: isHovered ? 1 : 0
      }} className="absolute inset-0 bg-gradient-to-br from-[#800000]/10 to-transparent rounded-lg pointer-events-none" />
      </div>
    </div>;
};