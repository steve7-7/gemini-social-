import { fetchMockConversations } from './geminiService';
import { type User, type Message, type Conversation } from '../types';
import { getAllUsers as getUsersFromUserService, initializeUsers as initializeUsersFromUserService } from './userService';

const MESSAGES_KEY = 'gemini_social_messages';

// Helper to get conversation ID
const getConversationId = (handle1: string, handle2: string): string => {
    return [handle1, handle2].sort().join(':');
};

export const initializeMessagingData = async (currentUser: User): Promise<void> => {
    // Rely on userService to initialize users. Here we just initialize messages.
    const existingMessages = localStorage.getItem(MESSAGES_KEY);
    if (existingMessages) {
        return; // Messages already initialized
    }

    try {
        const { messages: mockMessages } = await fetchMockConversations();
        
        const messagesWithConversationId = mockMessages.map(msg => ({
            ...msg,
            conversationId: getConversationId(msg.senderHandle, msg.recipientHandle)
        }));

        localStorage.setItem(MESSAGES_KEY, JSON.stringify(messagesWithConversationId));
    } catch (error) {
        console.error("Failed to initialize messaging data:", error);
        localStorage.setItem(MESSAGES_KEY, JSON.stringify([]));
    }
};

export const getConversations = (currentUser: User): Conversation[] => {
    const messagesJson = localStorage.getItem(MESSAGES_KEY);
    const messages: Message[] = messagesJson ? JSON.parse(messagesJson) : [];
    const allUsers = getUsersFromUserService();

    const conversationsMap = new Map<string, Message>();

    messages
        .filter(msg => msg.senderHandle === currentUser.handle || msg.recipientHandle === currentUser.handle)
        .forEach(msg => {
            const conversationId = getConversationId(msg.senderHandle, msg.recipientHandle);
            const existingLastMessage = conversationsMap.get(conversationId);
            if (!existingLastMessage || new Date(msg.timestamp) > new Date(existingLastMessage.timestamp)) {
                conversationsMap.set(conversationId, msg);
            }
        });

    return Array.from(conversationsMap.entries())
        .map(([id, lastMessage]) => {
            const participantHandle = id.split(':').find(h => h !== currentUser.handle);
            const participant = allUsers.find(u => u.handle === participantHandle);
            return participant ? { id, participant, lastMessage } : null;
        })
        .filter((c): c is Conversation => c !== null)
        .sort((a, b) => new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime());
};

export const getMessagesForConversation = (conversationId: string): Message[] => {
    const messagesJson = localStorage.getItem(MESSAGES_KEY);
    const allMessages: Message[] = messagesJson ? JSON.parse(messagesJson) : [];
    return allMessages
        .filter(msg => getConversationId(msg.senderHandle, msg.recipientHandle) === conversationId)
        .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};


export const sendMessage = (sender: User, recipient: User, content: string): Message => {
    const messagesJson = localStorage.getItem(MESSAGES_KEY);
    const allMessages: Message[] = messagesJson ? JSON.parse(messagesJson) : [];
    
    const newMessage: Message = {
        id: new Date().toISOString() + Math.random(),
        conversationId: getConversationId(sender.handle, recipient.handle),
        senderHandle: sender.handle,
        recipientHandle: recipient.handle,
        content: content,
        timestamp: new Date().toISOString(),
    };

    allMessages.push(newMessage);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(allMessages));

    return newMessage;
};
