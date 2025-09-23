
import { openDB, DBSchema, IDBPDatabase } from 'idb';

const DB_NAME = 'chatbot-history';
const DB_VERSION = 2;
const STORE_NAME = 'messages';
const CHAT_SESSIONS_STORE = 'chat-sessions';

interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  sessionId: string;
}

interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
  lastMessageAt: Date;
}

interface ChatbotDB extends DBSchema {
  [STORE_NAME]: {
    key: number;
    value: ChatMessage;
    indexes: { 'by-timestamp': Date; 'by-session': string };
  };
  [CHAT_SESSIONS_STORE]: {
    key: string;
    value: ChatSession;
    indexes: { 'by-created': Date };
  };
}

let dbPromise: Promise<IDBPDatabase<ChatbotDB>> | null = null;

const initDB = () => {
  if (dbPromise) {
    return dbPromise;
  }
  dbPromise = openDB<ChatbotDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion, transaction) {
      // Handle messages store
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('by-timestamp', 'timestamp');
        store.createIndex('by-session', 'sessionId');
      } else if (oldVersion < 2) {
        // Add sessionId index for existing store
        const store = transaction.objectStore(STORE_NAME);
        if (!store.indexNames.contains('by-session')) {
          store.createIndex('by-session', 'sessionId');
        }
      }

      // Handle chat sessions store
      if (!db.objectStoreNames.contains(CHAT_SESSIONS_STORE)) {
        const sessionStore = db.createObjectStore(CHAT_SESSIONS_STORE, {
          keyPath: 'id',
        });
        sessionStore.createIndex('by-created', 'createdAt');
      }
    },
  });
  return dbPromise;
};

export const addMessage = async (message: Omit<ChatMessage, 'id'>): Promise<void> => {
  const db = await initDB();
  await db.add(STORE_NAME, message as ChatMessage);
  
  // Update session's last message time
  if (message.sessionId) {
    const session = await db.get(CHAT_SESSIONS_STORE, message.sessionId);
    if (session) {
      session.lastMessageAt = message.timestamp;
      await db.put(CHAT_SESSIONS_STORE, session);
    }
  }
};

export const getMessages = async (sessionId?: string): Promise<ChatMessage[]> => {
  const db = await initDB();
  if (sessionId) {
    return db.getAllFromIndex(STORE_NAME, 'by-session', sessionId);
  }
  return db.getAllFromIndex(STORE_NAME, 'by-timestamp');
};

export const clearMessages = async (): Promise<void> => {
  const db = await initDB();
  await db.clear(STORE_NAME);
  await db.clear(CHAT_SESSIONS_STORE);
};

export const createChatSession = async (title: string): Promise<string> => {
  const db = await initDB();
  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const session: ChatSession = {
    id: sessionId,
    title,
    createdAt: new Date(),
    lastMessageAt: new Date(),
  };
  await db.add(CHAT_SESSIONS_STORE, session);
  return sessionId;
};

export const getChatSessions = async (): Promise<ChatSession[]> => {
  const db = await initDB();
  const sessions = await db.getAllFromIndex(CHAT_SESSIONS_STORE, 'by-created');
  return sessions.reverse(); // Most recent first
};

export const getMessagesForSession = async (sessionId: string): Promise<ChatMessage[]> => {
  const db = await initDB();
  return db.getAllFromIndex(STORE_NAME, 'by-session', sessionId);
};

export const deleteChatSession = async (sessionId: string): Promise<void> => {
  const db = await initDB();
  
  // Delete all messages for this session
  const messages = await db.getAllFromIndex(STORE_NAME, 'by-session', sessionId);
  for (const message of messages) {
    await db.delete(STORE_NAME, message.id);
  }
  
  // Delete the session itself
  await db.delete(CHAT_SESSIONS_STORE, sessionId);
};
