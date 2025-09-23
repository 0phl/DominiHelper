
import React, { useEffect, useState } from 'react';
import { MessageSquare, Trash2 } from 'lucide-react';
import { getChatSessions, deleteChatSession } from '../lib/db';
import { ConfirmationModal } from './ui/modal';

type ChatSession = {
  id: string;
  title: string;
  createdAt: Date;
  lastMessageAt: Date;
};

interface ChatHistoryProps {
  onSelectSession?: (sessionId: string) => void;
  currentSessionId?: string;
  onSessionDeleted?: (sessionId: string) => void;
  onClose?: () => void;
}

export const ChatHistory: React.FC<ChatHistoryProps> = ({
  onSelectSession,
  currentSessionId,
  onSessionDeleted,
  onClose
}) => {
  const [chatHistory, setChatHistory] = useState<ChatSession[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);

  const loadChatHistory = async () => {
    const sessions = await getChatSessions();
    setChatHistory(sessions);
  };

  useEffect(() => {
    loadChatHistory();
    const interval = setInterval(loadChatHistory, 2000); // Refresh every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const handleDeleteClick = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent session selection when clicking delete
    setSessionToDelete(sessionId);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (sessionToDelete) {
      await deleteChatSession(sessionToDelete);
      loadChatHistory();
      
      // Notify parent if this was the current session
      if (onSessionDeleted && sessionToDelete === currentSessionId) {
        onSessionDeleted(sessionToDelete);
      }
      
      setSessionToDelete(null);
    }
  };

  const handleCloseModal = () => {
    setDeleteModalOpen(false);
    setSessionToDelete(null);
  };

  const handleSessionClick = (sessionId: string) => {
    if (onSelectSession) {
      onSelectSession(sessionId);
    }
  };

  const selectedSession = chatHistory.find(session => session.id === sessionToDelete);

  return (
    <>
      <div className="w-full md:w-64 bg-white border-r border-gray-200 flex flex-col h-screen shadow-sm relative z-[60]">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Chat History</h2>
          <button onClick={onClose} className="md:hidden p-1 hover:bg-gray-200 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          {chatHistory.map(session => (
            <div
              key={session.id}
              className={`group relative mb-3 rounded-lg cursor-pointer transition-all duration-200 ${
                currentSessionId === session.id
                  ? 'bg-[#800000]/10 border-l-4 border-[#800000] shadow-sm'
                  : 'hover:bg-gray-50 border border-transparent hover:border-gray-200'
              }`}
              onClick={() => handleSessionClick(session.id)}
            >
              <div className="flex items-start p-2 pr-10">
                <MessageSquare size={16} className="text-gray-500 mr-3 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {session.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(session.lastMessageAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => handleDeleteClick(session.id, e)}
                className="absolute top-1.5 right-1.5 p-1 hover:bg-red-100 rounded-full transition-all duration-200 z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                title="Delete chat"
              >
                <Trash2 size={12} className="text-red-500" />
              </button>
            </div>
          ))}
          {chatHistory.length === 0 && (
            <div className="text-center text-gray-500 text-sm mt-8 px-4">
              <MessageSquare size={32} className="mx-auto mb-2 text-gray-300" />
              <p>No chat history yet</p>
              <p className="text-xs mt-1">Start a conversation to see your chats here</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        title="Delete Chat"
        message={`Are you sure you want to delete "${selectedSession?.title || 'this chat'}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        confirmButtonClass="bg-red-600 hover:bg-red-700 text-white"
      />
    </>
  );
};
