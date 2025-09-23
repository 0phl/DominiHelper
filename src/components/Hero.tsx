import React from 'react';
import { Sparkles } from './ui/sparkles';
import { motion } from 'framer-motion';
export const Hero = ({
  onChatOpen
}: {
  onChatOpen: () => void;
}) => {
  return <section className="w-full min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden bg-white relative">
      {/* Background gradient */}
      <div className="absolute inset-0 w-full h-full bg-white">
        <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#800000]/10 via-transparent to-transparent"></div>
      </div>
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#800000]/10 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{
      animationDuration: '8s'
    }}></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#800000]/10 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{
      animationDuration: '12s'
    }}></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="mt-8 mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-[#800000]/10 text-[#800000] font-medium text-sm mb-4">
              St. Dominic College of Asia
            </span>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-gray-900">
              Meet <Sparkles className="inline-block">DominiHelper</Sparkles>
              <br />
              <span className="text-[#800000]">Your Academic AI Assistant</span>
            </h1>
          </motion.div>
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="text-lg md:text-xl text-gray-600 max-w-3xl mb-8">
            Get instant answers, homework help, and campus information with our AI
            chatbot.
          </motion.p>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.6
        }} className="flex flex-col sm:flex-row gap-4">
            <button onClick={onChatOpen} className="bg-[#800000] hover:bg-[#600000] text-white font-medium px-6 py-2 sm:px-8 sm:py-3 text-sm sm:text-base rounded-md transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
              Get Started
            </button>
            <button 
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-6 py-2 sm:px-8 sm:py-3 text-sm sm:text-base rounded-md transition-all"
            >
              Learn More
            </button>
          </motion.div>
        </div>
        <motion.div initial={{
        opacity: 0,
        y: 40
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1,
        delay: 0.8
      }} className="mt-16 md:mt-24 mb-12 md:mb-20 w-full max-w-4xl mx-auto px-2 sm:px-6">
          <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] bg-gray-100 rounded-xl overflow-hidden shadow-2xl">
            {/* Chat interface mockup */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-100 p-2 sm:p-4">
              <div className="w-full h-8 bg-[#800000] rounded-t-lg flex items-center px-4 relative">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white text-xs font-medium pointer-events-none select-none w-full">
                  DominiHelper Chat
                </div>
              </div>
              <div className="bg-white h-[calc(100%-2rem)] rounded-b-lg p-2 sm:p-4 flex flex-col">
                <div className="flex items-start mb-2 sm:mb-4">
                  <img
                    src="/assets/images/nico.png"
                    alt="DominiHelper Logo"
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white object-contain border border-gray-200 flex-shrink-0"
                  />
                  <div className="ml-2 sm:ml-3 bg-gray-100 p-2 sm:p-3 rounded-lg rounded-tl-none max-w-[80%]">
                    <p className="text-xs sm:text-sm">
                      Hello! I'm Nico, your AI assistant for St. Dominic
                      College of Asia. How can I help you today?
                    </p>
                  </div>
                </div>
                <div className="flex items-start mb-2 sm:mb-4 justify-end">
                  <div className="mr-2 sm:mr-3 bg-[#800000]/10 p-2 sm:p-3 rounded-lg rounded-tr-none max-w-[80%]">
                    <p className="text-xs sm:text-sm">
                      When is the deadline for midterm project submissions?
                    </p>
                  </div>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {/* User profile SVG icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a7.5 7.5 0 1115 0v.75a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75v-.75z" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-start mb-2 sm:mb-4">
                  <img
                    src="/assets/images/nico.png"
                    alt="DominiHelper Logo"
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white object-contain border border-gray-200 flex-shrink-0"
                  />
                  <div className="ml-2 sm:ml-3 bg-gray-100 p-2 sm:p-3 rounded-lg rounded-tl-none max-w-[80%]">
                    <p className="text-xs sm:text-sm">
                      The midterm project submissions are due on October 15th at
                      11:59 PM. You can submit through the college portal. Need
                      help with anything else?
                    </p>
                  </div>
                </div>
                <div className="mt-auto">
                  <div className="relative">
                    <input type="text" placeholder="Type your question..." className="w-full p-2 sm:p-3 pr-10 sm:pr-12 rounded-lg border border-gray-300 focus:outline-none focus:border-[#800000] text-xs sm:text-sm" />
                    <button className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-[#800000]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};