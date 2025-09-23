import React, { useEffect, useState, useRef } from 'react';
import { Send, X } from 'lucide-react';
import { addMessage, createChatSession, getMessagesForSession } from '../lib/db';
import { ChatHistory } from './ChatHistory';
import { HamburgerIcon } from './ui/hamburger-icon';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  sessionId: string;
};

const getInitialMessage = (sessionId: string): Message => ({
  id: 1,
  text: "Hello! I'm Nico, your AI assistant for St. Dominic College of Asia. How can I help you today?",
  sender: 'bot',
  timestamp: new Date(),
  sessionId
});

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
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const maxChars = 1000;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const initializeChat = async () => {
      // Create a temporary session ID for this chat (don't save to database yet)
      const sessionId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      setCurrentSessionId(sessionId);
      
      // Set initial message with session ID (don't save to database yet)
      const initialMessage = getInitialMessage(sessionId);
      setMessages([initialMessage]);
    };
    initializeChat();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Focus the input when the chat opens
    inputRef.current?.focus();

    // Set initial sidebar state based on screen size
    const handleResize = () => {
      const isMobile = window.innerWidth < 768; // md breakpoint
      if (!isMobile) {
        // Auto-open on desktop
        setShowHistory(true);
      }
      // On mobile, keep it closed by default (already false)
    };
    
    // Set initial state
    handleResize();
    
    // Listen for resize events
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-resize textarea up to a reasonable height
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const maxHeight = 160; // ~8 lines depending on font
    el.style.height = 'auto';
    const newHeight = Math.min(el.scrollHeight, maxHeight);
    el.style.height = `${newHeight}px`;
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [inputValue]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '' || !currentSessionId) return;

    // If this is the first user message, create the session and save initial bot message
    if (messages.length === 1 && currentSessionId.startsWith('temp_')) {
      // Generate a smart title based on the user's first message
      const chatTitle = generateChatTitle(inputValue);
      const realSessionId = await createChatSession(chatTitle);
      setCurrentSessionId(realSessionId);
      
      // Save the initial bot message with the real session ID
      await addMessage({
        text: messages[0].text,
        sender: messages[0].sender,
        timestamp: messages[0].timestamp,
        sessionId: realSessionId
      });
      
      // Update the current session ID for the user message
      const userMessage: Omit<Message, 'id'> = {
        text: inputValue,
        sender: 'user',
        timestamp: new Date(),
        sessionId: realSessionId
      };
      await addMessage(userMessage);
      
      // Update local messages with real session ID
      setMessages(prev => prev.map(msg => ({ ...msg, sessionId: realSessionId })));
      const newUserMessage = { ...userMessage, id: Date.now() };
      setMessages(prev => [...prev, newUserMessage]);
    } else {
      // Normal message handling for existing sessions
      const userMessage: Omit<Message, 'id'> = {
        text: inputValue,
        sender: 'user',
        timestamp: new Date(),
        sessionId: currentSessionId
      };
      await addMessage(userMessage);
      
      // Update local messages
      const newUserMessage = { ...userMessage, id: Date.now() };
      setMessages(prev => [...prev, newUserMessage]);
    }
    
    setInputValue('');

    // Show typing indicator
    setIsTyping(true);

    // Generate bot response with a small delay to simulate thinking
    setTimeout(async () => {
      const botResponse = generateResponse(inputValue);
      const botMessage: Omit<Message, 'id'> = {
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        sessionId: currentSessionId
      };
      await addMessage(botMessage);
      
      // Update local messages
      const newBotMessage = { ...botMessage, id: Date.now() + 1 };
      setMessages(prev => [...prev, newBotMessage]);
      setIsTyping(false);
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date): string => {
    return new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const generateChatTitle = (firstUserMessage: string): string => {
    const message = firstUserMessage.toLowerCase().trim();
    
    // Generate title based on keywords in the message
    if (message.includes('exam') || message.includes('test')) {
      return 'Exam Information';
    } else if (message.includes('enrollment') || message.includes('enroll')) {
      return 'Enrollment Help';
    } else if (message.includes('tuition') || message.includes('payment') || message.includes('fee')) {
      return 'Tuition & Payments';
    } else if (message.includes('schedule') || message.includes('class')) {
      return 'Class Schedule';
    } else if (message.includes('library')) {
      return 'Library Information';
    } else if (message.includes('campus') || message.includes('location') || message.includes('building')) {
      return 'Campus Information';
    } else if (message.includes('professor') || message.includes('teacher') || message.includes('faculty')) {
      return 'Faculty Information';
    } else if (message.includes('deadline') || message.includes('assignment')) {
      return 'Assignment Help';
    } else if (message.includes('hello') || message.includes('hi') || message.includes('help')) {
      return 'General Inquiry';
    } else {
      // Use first few words of the message as title
      const words = firstUserMessage.split(' ').slice(0, 4).join(' ');
      return words.length > 30 ? words.substring(0, 30) + '...' : words;
    }
  };

  const handleNewChat = async () => {
    // Create a temporary session ID for the new chat (don't save to database yet)
    const sessionId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setCurrentSessionId(sessionId);
    
    // Set initial message with session ID (don't save to database yet)
    const initialMessage = getInitialMessage(sessionId);
    setMessages([initialMessage]);
  };

  const handleSelectSession = async (sessionId: string) => {
    if (sessionId === currentSessionId) return;
    
    setCurrentSessionId(sessionId);
    const sessionMessages = await getMessagesForSession(sessionId);
    setMessages(sessionMessages);
  };

  const handleSessionDeleted = async (deletedSessionId: string) => {
    if (deletedSessionId === currentSessionId) {
      // If current session was deleted, create a new one
      await handleNewChat();
    }
  };

  // Check if there's actual conversation (more than just the initial bot message)
  const hasConversation = messages.length > 1;

  return (
    <div className="flex h-screen relative">
      {/* Mobile overlay for chat history */}
      {showHistory && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowHistory(false)} />
      )}
      
      {/* Chat History Panel */}
      <div className={`
        transition-all duration-300 ease-in-out z-[60] md:z-auto
        ${showHistory
          ? 'w-full md:w-64 fixed md:relative inset-y-0 left-0'
          : 'w-0 md:w-0 -translate-x-full md:-translate-x-64 pointer-events-none'
        }
        flex-shrink-0 md:flex-shrink-0 overflow-hidden
      `}>
        <ChatHistory
          onSelectSession={handleSelectSession}
          currentSessionId={currentSessionId}
          onSessionDeleted={handleSessionDeleted}
          onClose={() => setShowHistory(false)}
        />
      </div>
      
      {/* Main Chat Area */}
      <div className="flex flex-col h-screen w-full bg-gray-50">
        {/* Chat header */}
        <div className="bg-[#800000] text-white px-3 md:px-4 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center min-w-0 flex-1">
            <HamburgerIcon
              isOpen={showHistory}
              onClick={() => setShowHistory(!showHistory)}
              className="mr-2 md:mr-3 flex-shrink-0"
            />
            <div className="flex items-center min-w-0">
              <img
                src="/assets/images/DominiHelper.svg"
                alt="DominiHelper Text Logo"
                className="h-6 md:h-8 w-auto object-contain"
              />
            </div>
          </div>
          <div className="flex items-center flex-shrink-0">
            <button
              onClick={handleNewChat}
              disabled={!hasConversation}
              className={`mr-2 md:mr-3 px-2 md:px-3 py-1 text-xs md:text-sm rounded-md transition-colors ${
                hasConversation
                  ? 'bg-[#600000] hover:bg-[#500000] text-white'
                  : 'bg-gray-400 text-gray-600 cursor-not-allowed'
              }`}
              title={hasConversation ? 'Start a new chat' : 'Start a conversation first'}
            >
              <span className="hidden sm:inline">New Chat</span>
              <span className="sm:hidden">New</span>
            </button>
            <button onClick={onClose} className="p-1 hover:bg-[#600000] rounded-full transition-colors">
              <X size={16} className="md:size-[18px]" />
            </button>
          </div>
        </div>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 md:p-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            {messages.map(message => (
              <div key={message.id} className={`mb-3 md:mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.sender === 'bot' && (
                  <img
                    src="/assets/images/nico.png"
                    alt="DominiHelper Logo"
                    className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white mr-2 object-contain border border-gray-200 flex-shrink-0"
                  />
                )}
                <div className={`rounded-lg p-3 max-w-[85%] md:max-w-[80%] ${message.sender === 'user' ? 'bg-[#800000]/10 rounded-tr-none' : 'bg-white border border-gray-200 rounded-tl-none'}`}>
                  <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words break-all">{message.text}</p>
                  <p className="text-xs text-gray-500 mt-1 text-right">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
                {message.sender === 'user' && (
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 ml-2 overflow-hidden">
                    {/* User profile SVG icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 md:w-6 md:h-6 text-gray-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a7.5 7.5 0 1115 0v.75a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75v-.75z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
            {/* Typing indicator */}
            {isTyping && (
              <div className="mb-3 md:mb-4 flex justify-start">
                <img
                  src="/assets/images/nico.png"
                  alt="DominiHelper Logo"
                  className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white mr-2 object-contain border border-gray-200 flex-shrink-0"
                />
                <div className="rounded-lg p-3 max-w-[85%] md:max-w-[80%] bg-white border border-gray-200 rounded-tl-none">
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
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat input */}
        <div className="p-3 md:p-4 border-t border-gray-200 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={e => {
                    const next = e.target.value.slice(0, maxChars);
                    setInputValue(next);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  rows={1}
                  className="w-full resize-none p-2 md:p-3 text-sm md:text-base border border-gray-300 rounded-md focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                  disabled={isTyping}
                />
                <div className="mt-1 text-xs text-gray-500 text-right">{`${inputValue.length}/${maxChars}`}</div>
              </div>
              <button
                onClick={handleSendMessage}
                disabled={inputValue.trim() === '' || isTyping}
                className={`self-stretch px-3 md:px-4 py-2 md:py-3 rounded-md ${inputValue.trim() === '' || isTyping ? 'bg-gray-300 text-gray-500' : 'bg-[#800000] text-white hover:bg-[#600000]'} transition-colors`}
                title={isTyping ? 'Wait for the bot to finish typing' : 'Send message (Enter)'}
              >
                <Send size={18} className="md:size-[20px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};