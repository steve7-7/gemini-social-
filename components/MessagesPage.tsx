
import React, { useState, useEffect, useCallback } from 'react';
import { type Conversation, type Message, type User } from '../types';
import * as messageService from '../services/messageService';
import { ConversationList } from './ConversationList';
import { ConversationView } from './ConversationView';

interface MessagesPageProps {
  currentUser: User;
}

export const MessagesPage: React.FC<MessagesPageProps> = ({ currentUser }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    await messageService.initializeMessagingData(currentUser);
    const convos = messageService.getConversations(currentUser);
    setConversations(convos);
    if (convos.length > 0 && !selectedConversation) {
      handleSelectConversation(convos[0].id, convos);
    }
    setLoading(false);
  }, [currentUser, selectedConversation]);

  useEffect(() => {
    loadData();
  }, [loadData]);
  
  const handleSelectConversation = (conversationId: string, currentConversations: Conversation[]) => {
      const conversation = currentConversations.find(c => c.id === conversationId) ?? null;
      if(conversation) {
        setSelectedConversation(conversation);
        const newMessages = messageService.getMessagesForConversation(conversationId);
        setMessages(newMessages);
      }
  };

  const handleSendMessage = (content: string) => {
    if (!selectedConversation) return;

    messageService.sendMessage(currentUser, selectedConversation.participant, content);
    // Refresh data to show the new message
    const updatedMessages = messageService.getMessagesForConversation(selectedConversation.id);
    setMessages(updatedMessages);

    // Also refresh conversations to update last message and order
    const updatedConversations = messageService.getConversations(currentUser);
    setConversations(updatedConversations);
  };

  if (loading) {
      return <div className="p-4 text-center h-screen">Loading messages...</div>
  }

  return (
    <div className="grid grid-cols-10 h-screen-minus-header">
        <style>{`.h-screen-minus-header { height: calc(100vh - 56px); }`}</style>
      {/* Conversation List */}
      <div className="col-span-10 md:col-span-4 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-xl font-bold">Messages</h2>
        </div>
        <ConversationList 
            conversations={conversations} 
            selectedConversationId={selectedConversation?.id || null} 
            onSelectConversation={(id) => handleSelectConversation(id, conversations)}
        />
      </div>

      {/* Conversation View */}
      <div className="hidden md:block md:col-span-6 h-full">
        {selectedConversation ? (
          <ConversationView
            conversation={selectedConversation}
            messages={messages}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-text-secondary">
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
};
