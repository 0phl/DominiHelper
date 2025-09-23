import React, { useState, useEffect } from 'react';
import { TextRevealCard } from './ui/text-reveal-card';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export const Testimonials = () => {
  const testimonials = [{
    quote: 'DominiHelper helped me prepare for my exams and improved my grades significantly. The 24/7 availability is a game-changer!',
    author: 'Maria Santos',
    role: 'Nursing Student',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1061&q=80'
  }, {
    quote: 'As a working student, I needed flexible support for my studies. DominiHelper has been my academic lifeline this semester.',
    author: 'Juan Reyes',
    role: 'Business Administration Student',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80'
  }, {
    quote: 'The campus guide feature helps me find information about St. Dominic easily. I can quickly get information about school rules and processes!',
    author: 'Angela Cruz',
    role: 'Computer Science Student',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  }, {
    quote: 'DominiHelper made research so much easier! I can get quick answers to complex questions about my thesis topic.',
    author: 'Carlos Mendoza',
    role: 'Psychology Student',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  }, {
    quote: 'The personalized study plans helped me balance my coursework effectively. My GPA improved from 2.8 to 3.6!',
    author: 'Lisa Chen',
    role: 'Engineering Student',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  }, {
    quote: 'I love how DominiHelper connects me with study groups and collaborative projects. Learning became more social!',
    author: 'Miguel Rodriguez',
    role: 'Education Student',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80'
  }];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  // Calculate how many testimonials to show at once
  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);
  
  const nextTestimonial = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % totalPages);
  };
  
  const prevTestimonial = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1 + totalPages) % totalPages);
  };
  
  const nextMobileTestimonial = () => {
    setMobileIndex(prevIndex => (prevIndex + 1) % testimonials.length);
  };
  
  const prevMobileTestimonial = () => {
    setMobileIndex(prevIndex => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };
  
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };
  
  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold && currentIndex > 0) {
      prevTestimonial();
    } else if (info.offset.x < -threshold && currentIndex < totalPages - 1) {
      nextTestimonial();
    }
  };
  
  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % totalPages);
    }, 5000); // Change slide every 5 seconds
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, totalPages]);
  
  // Get current testimonials to display
  const getCurrentTestimonials = () => {
    const startIndex = currentIndex * testimonialsPerPage;
    return testimonials.slice(startIndex, startIndex + testimonialsPerPage);
  };
  return <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What <span className="text-[#800000]">Students</span> Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from fellow students at St. Dominic College of Asia who have
            transformed their academic journey with DominiHelper.
          </p>
        </div>
        <div className="max-w-5xl mx-auto relative">
          {/* Desktop carousel */}
          <div className="hidden md:block relative"
               onMouseEnter={() => setIsAutoPlaying(false)}
               onMouseLeave={() => setIsAutoPlaying(true)}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
            >
              {getCurrentTestimonials().map((testimonial, index) => (
                <TextRevealCard key={`${currentIndex}-${index}`} text={testimonial.author} revealText={testimonial.role}>
                  <div className="flex flex-col h-full">
                    <div className="flex-1">
                      <p className="text-gray-700 italic">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-4 flex items-center">
                      <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                        <img src={testimonial.avatar} alt={testimonial.author} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{testimonial.author}</p>
                        <p className="text-xs text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </TextRevealCard>
              ))}
            </motion.div>
            
            {/* Navigation arrows - only show if more than one page */}
            {totalPages > 1 && (
              <>
                <button
                  onClick={prevTestimonial}
                  className="absolute -left-16 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-gray-200 text-gray-600 hover:bg-[#800000] hover:text-white transition-all transform hover:scale-110"
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="absolute -right-16 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-gray-200 text-gray-600 hover:bg-[#800000] hover:text-white transition-all transform hover:scale-110"
                  disabled={currentIndex === totalPages - 1}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            
            {/* Pagination dots - only show if more than one page */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8 space-x-2">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-[#800000] scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          {/* Mobile slider */}
          <div className="md:hidden">
            <motion.div key={mobileIndex} initial={{
            opacity: 0,
            x: 100
          }} animate={{
            opacity: 1,
            x: 0
          }} exit={{
            opacity: 0,
            x: -100
          }} transition={{
            duration: 0.3
          }} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <p className="text-gray-700 italic mb-4">
                &ldquo;{testimonials[mobileIndex].quote}&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                  <img src={testimonials[mobileIndex].avatar} alt={testimonials[mobileIndex].author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium">
                    {testimonials[mobileIndex].author}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonials[mobileIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Mobile navigation with pagination dots */}
            <div className="flex justify-center items-center mt-6 space-x-4">
              <button onClick={prevMobileTestimonial} className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-[#800000] hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Mobile pagination dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setMobileIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === mobileIndex
                        ? 'bg-[#800000] scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
              
              <button onClick={nextMobileTestimonial} className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-[#800000] hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            
            {/* Mobile testimonial counter */}
            <div className="text-center mt-4">
              <span className="text-sm text-gray-500">
                {mobileIndex + 1} of {testimonials.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};