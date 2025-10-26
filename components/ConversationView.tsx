
import React, { useState, useEffect, useRef } from 'react';
import { type Conversation, type Message, type User } from '../types';
import { MessageBubble } from './MessageBubble';
import { SendIcon, MoreIcon } from './Icons';

interface ConversationViewProps {
  conversation: Conversation;
  messages: Message[];
  currentUser: User;
  onSendMessage: (content: string) => void;
}

export const ConversationView: React.FC<ConversationViewProps> = ({ conversation, messages, currentUser, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center p-3 border-b border-border">
        <img src={conversation.participant.avatarUrl} alt={conversation.participant.name} className="h-10 w-10 rounded-full" />
        <div className="ml-3">
          <p className="font-bold text-text-primary">{conversation.participant.name}</p>
          <p className="text-sm text-text-secondary">{conversation.participant.handle}</p>
        </div>
        <button className="ml-auto p-2 rounded-full hover:bg-primary/10 text-text-secondary hover:text-primary">
            <MoreIcon className="w-5 h-5"/>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-2">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isOwnMessage={msg.senderHandle === currentUser.handle} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-background">
        <form onSubmit={handleSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Start a new message"
            className="w-full bg-surface rounded-full py-2 px-4 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Message input"
          />
          <button type="submit" disabled={!newMessage.trim()} className="p-2 bg-primary rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-opacity-90" aria-label="Send message">
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};
