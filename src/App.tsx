import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ChatbotUI } from './components/ChatbotUI';
export function App() {
  const [showChatbot, setShowChatbot] = useState(false);
  const handleOpenChatbot = () => {
    setShowChatbot(true);
  };
  const handleCloseChatbot = () => {
    setShowChatbot(false);
  };
  return <div className="w-full min-h-screen bg-white">
      {showChatbot ? <ChatbotUI onClose={handleCloseChatbot} /> : <>
          <Navbar onChatOpen={handleOpenChatbot} />
          <Hero onChatOpen={handleOpenChatbot} />
          <Features />
          <HowItWorks />
          <Testimonials />
          <CTA onChatOpen={handleOpenChatbot} />
          <Footer />
        </>}
    </div>;
}