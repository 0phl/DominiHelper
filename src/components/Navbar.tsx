import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
export const Navbar = ({
  onChatOpen
}: {
  onChatOpen: () => void;
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleGetStarted = () => {
    onChatOpen();
    setMobileMenuOpen(false);
  };
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img
                src="/assets/images/DominiHelper.svg"
                alt="DominiHelper Logo"
                className="h-12 w-auto"
              />
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <a href="#features" className="text-gray-700 hover:text-[#800000] px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-[#800000] px-3 py-2 rounded-md text-sm font-medium transition-colors">
                How It Works
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#800000] px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Testimonials
              </a>
              <button onClick={handleGetStarted} className="bg-[#800000] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#600000] transition-colors">
                Get Started
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[#800000] focus:outline-none">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <a href="#features" className="text-gray-700 hover:text-[#800000] block px-3 py-2 rounded-md text-base font-medium" onClick={() => setMobileMenuOpen(false)}>
              Features
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-[#800000] block px-3 py-2 rounded-md text-base font-medium" onClick={() => setMobileMenuOpen(false)}>
              How It Works
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-[#800000] block px-3 py-2 rounded-md text-base font-medium" onClick={() => setMobileMenuOpen(false)}>
              Testimonials
            </a>
            <button className="bg-[#800000] text-white block w-full text-left px-4 py-2 rounded-md text-base font-medium hover:bg-[#600000] transition-colors mt-4" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>
        </div>}
    </nav>;
};