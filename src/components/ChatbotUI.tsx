import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeft, Send, X } from 'lucide-react';
type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
};
const initialMessages: Message[] = [{
  id: 1,
  text: "Hello! I'm DominiHelper, your AI assistant for St. Dominic College of Asia. How can I help you today?",
  sender: 'bot',
  timestamp: new Date()
}];
// Hardcoded responses based on keywords
const responses: {
  [key: string]: string;
} = {
  hello: 'Hi there! How can I assist you with your studies today?',
  hi: 'Hello! What can I help you with?',
  deadline: "Most assignment deadlines are posted on the college portal. Is there a specific course you're asking about?",
  exam: 'Exam schedules are typically released two weeks before the examination period. The midterm exams are scheduled for October 10-14.',
  library: "The library is open Monday to Friday from 8:00 AM to 8:00 PM, and Saturday from 8:00 AM to 5:00 PM. It's closed on Sundays.",
  enrollment: "Enrollment for the next semester starts on November 15. You can enroll online through the student portal or visit the registrar's office.",
  tuition: 'Tuition payment deadlines for this semester are: 1st installment - August 30, 2nd installment - September 30, and final installment - October 30.',
  schedule: 'Your class schedule can be accessed through the student portal. Would you like me to guide you on how to check it?',
  professor: 'You can find faculty office hours on the department website or posted outside their office doors. Most professors also include this information in their syllabi.',
  campus: "The main campus is located at Emilio Aguinaldo Highway, Talaba IV, Bacoor City, Cavite. Is there a specific building or office you're looking for?",
  help: 'I can help with information about courses, schedules, campus facilities, deadlines, and general academic questions. What do you need assistance with?',
  thanks: "You're welcome! If you have any other questions, feel free to ask anytime.",
  'thank you': "You're welcome! Is there anything else I can help you with today?",
  bye: 'Goodbye! Feel free to chat again whenever you need assistance.'
};
// Default response if no keyword matches
const defaultResponse = "I don't have specific information on that topic yet. For detailed information, please check the college website or contact the appropriate department.";
export const ChatbotUI = ({
  onClose
}: {
  onClose: () => void;
}) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  useEffect(() => {
    // Focus the input when the chat opens
    inputRef.current?.focus();
  }, []);
  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    // Show typing indicator
    setIsTyping(true);
    // Generate bot response with a small delay to simulate thinking
    setTimeout(() => {
      const botResponse = generateResponse(inputValue);
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setIsTyping(false);
      setMessages(prev => [...prev, botMessage]);
    }, 1500); // Longer delay to show typing animation
  };
  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    // Check if any keywords match
    for (const [keyword, response] of Object.entries(responses)) {
      if (input.includes(keyword)) {
        return response;
      }
    }
    // If no specific keywords match, return default response
    return defaultResponse;
  };
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  return <div className="flex flex-col h-screen w-full bg-gray-50">
      {/* Chat header */}
      <div className="bg-[#800000] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center">
          <button onClick={onClose} className="mr-3 p-1 hover:bg-[#600000] rounded-full transition-colors">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center">
            <img
              src="/assets/images/DominiHelperLogo.svg"
              alt="DominiHelper Logo"
              className="w-8 h-8 rounded-full bg-white mr-2 object-contain border border-gray-200"
            />
            <img
              src="/assets/images/DominiHelper.svg"
              alt="DominiHelper Text Logo"
              className="h-8 w-auto object-contain"
            />
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-[#600000] rounded-full transition-colors">
          <X size={18} />
        </button>
      </div>
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {messages.map(message => <div key={message.id} className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.sender === 'bot' && (
                <img
                  src="/assets/images/DominiHelperLogo.svg"
                  alt="DominiHelper Logo"
                  className="w-8 h-8 rounded-full bg-white mr-2 object-contain border border-gray-200"
                />
              )}
              <div className={`rounded-lg p-3 max-w-[80%] ${message.sender === 'user' ? 'bg-[#800000]/10 rounded-tr-none' : 'bg-white border border-gray-200 rounded-tl-none'}`}>
                <p className="text-sm md:text-base">{message.text}</p>
                <p className="text-xs text-gray-500 mt-1 text-right">
                  {formatTime(message.timestamp)}
                </p>
              </div>
              {message.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 ml-2 overflow-hidden">
                  {/* User profile SVG icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a7.5 7.5 0 1115 0v.75a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75v-.75z" />
                  </svg>
                </div>
              )}
            </div>)}
          {/* Typing indicator */}
          {isTyping && <div className="mb-4 flex justify-start">
              <img
                src="/assets/images/DominiHelperLogo.svg"
                alt="DominiHelper Logo"
                className="w-8 h-8 rounded-full bg-white mr-2 object-contain border border-gray-200"
              />
              <div className="rounded-lg p-3 max-w-[80%] bg-white border border-gray-200 rounded-tl-none">
                <div className="flex space-x-1 items-center h-5">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
                animationDelay: '0ms'
              }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
                animationDelay: '300ms'
              }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
                animationDelay: '600ms'
              }}></div>
                </div>
              </div>
            </div>}
          <div ref={messagesEndRef} />
        </div>
      </div>
      {/* Chat input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center">
            <input ref={inputRef} type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyPress={handleKeyPress} placeholder="Type your message..." className="flex-1 p-3 border border-gray-300 rounded-l-md focus:outline-none focus:border-[#800000]" disabled={isTyping} />
            <button onClick={handleSendMessage} disabled={inputValue.trim() === '' || isTyping} className={`p-3 rounded-r-md ${inputValue.trim() === '' || isTyping ? 'bg-gray-300 text-gray-500' : 'bg-[#800000] text-white hover:bg-[#600000]'} transition-colors`}>
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>;
};