import React, { useState, useEffect } from 'react';
import { TextRevealCard } from './ui/text-reveal-card';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export const Testimonials = () => {
  const testimonials = [{
    quote: 'Sobrang helpful ng DominiHelper sa studies ko! Napaka-convenient ng 24/7 availability, nakakakuha ako ng answers anytime.',
    author: 'Ronan D.',
    role: 'Information Technology Student'
  }, {
    quote: 'As a working student, grabe yung convenience ng DominiHelper. Hindi na ako mahihirapan mag-balance ng work and studies.',
    author: 'Zhawn M.',
    role: 'Information Technology Student'
  }, {
    quote: 'Ang campus guide feature sobrang useful! Madali lang makakuha ng info about school rules and processes. Super convenient!',
    author: 'Zachi T.',
    role: 'Information Technology Student'
  }, {
    quote: 'DominiHelper made research so much easier! Nakakakuha ako ng quick answers sa complex questions about my thesis. Ang galing!',
    author: 'John Rey G.',
    role: 'Information Technology Student'
  }, {
    quote: 'Yung personalized study plans nakakatulong talaga sa pag-balance ng coursework. My GPA improved from 2.8 to 3.6! Amazing!',
    author: 'Joseph M.',
    role: 'Information Technology Student'
  }, {
    quote: 'Love ko yung way na nakakaconnect ako sa study groups through DominiHelper. Learning became more fun and social!',
    author: 'Francesca S.',
    role: 'Information Technology Student'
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
                      <div className="w-10 h-10 rounded-full bg-[#800000] flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-lg">
                          {testimonial.author.charAt(0)}
                        </span>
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
                <div className="w-10 h-10 rounded-full bg-[#800000] flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">
                    {testimonials[mobileIndex].author.charAt(0)}
                  </span>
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