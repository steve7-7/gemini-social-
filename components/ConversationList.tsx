
import React from 'react';
import { type Conversation } from '../types';

interface ConversationListProps {
    conversations: Conversation[];
    selectedConversationId: string | null;
    onSelectConversation: (conversationId: string) => void;
}

const formatTimestamp = (timestamp: string): string => {
    const now = new Date();
    const msgDate = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - msgDate.getTime()) / 1000);

    if (diffInSeconds < 60) return `now`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;
    
    return msgDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const ConversationList: React.FC<ConversationListProps> = ({ conversations, selectedConversationId, onSelectConversation }) => {
    return (
        <div className="overflow-y-auto">
            {conversations.map(convo => (
                <div
                    key={convo.id}
                    onClick={() => onSelectConversation(convo.id)}
                    className={`flex items-center p-3 cursor-pointer transition-colors duration-200 ${selectedConversationId === convo.id ? 'bg-primary/20' : 'hover:bg-surface/50'}`}
                >
                    <img src={convo.participant.avatarUrl} alt={convo.participant.name} className="h-12 w-12 rounded-full" />
                    <div className="ml-3 flex-1 overflow-hidden">
                        <div className="flex justify-between items-baseline">
                            <p className="font-bold text-text-primary truncate">{convo.participant.name}</p>
                            <p className="text-sm text-text-secondary flex-shrink-0 ml-2">{formatTimestamp(convo.lastMessage.timestamp)}</p>
                        </div>
                        <p className="text-sm text-text-secondary truncate">{convo.lastMessage.content}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};
