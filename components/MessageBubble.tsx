
import React from 'react';
import { type Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwnMessage }) => {
  const bubbleClasses = isOwnMessage
    ? 'bg-primary text-white self-end'
    : 'bg-surface text-text-primary self-start';

  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex flex-col max-w-xs md:max-w-md ${isOwnMessage ? 'items-end self-end' : 'items-start self-start'} my-1`}>
      <div className={`px-4 py-2 rounded-2xl ${bubbleClasses}`}>
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
      <span className="text-xs text-text-secondary mt-1 px-2">{time}</span>
    </div>
  );
};
