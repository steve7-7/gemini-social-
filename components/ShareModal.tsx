
import React, { useState } from 'react';
import { type Post } from '../types';
import { CloseIcon, RepostIcon } from './Icons';

interface ShareModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ post, isOpen, onClose }) => {
    const [copyButtonText, setCopyButtonText] = useState('Copy link');

    if (!isOpen || !post) return null;

    const handleCopyLink = () => {
        // In a real app, this would be a URL to the post page.
        const postUrl = `${window.location.origin}/post/${post.id}`;
        navigator.clipboard.writeText(postUrl).then(() => {
            setCopyButtonText('Copied!');
            setTimeout(() => setCopyButtonText('Copy link'), 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            setCopyButtonText('Failed to copy');
             setTimeout(() => setCopyButtonText('Copy link'), 2000);
        });
    };
    
    const postToShow = post.repostOf || post;

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-modal-title"
        >
            <div 
                className="bg-background rounded-2xl w-full max-w-md m-4 flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center p-3 border-b border-border">
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-surface">
                        <CloseIcon className="w-5 h-5 text-text-primary"/>
                    </button>
                    <h2 id="share-modal-title" className="text-xl font-bold ml-4">Share Post</h2>
                </div>
                
                <div className="p-4">
                    <p className="text-text-secondary mb-4">Share this post with others.</p>
                    
                    {/* Simplified Post Preview */}
                    <div className="border border-border rounded-lg p-3 mb-4">
                        {post.repostOf && (
                             <div className="flex items-center text-xs text-text-secondary mb-2">
                                <RepostIcon className="w-3 h-3 mr-1"/>
                                <p>{post.user.name} reposted</p>
                            </div>
                        )}
                        <div className="flex items-center space-x-2">
                            <img src={postToShow.user.avatarUrl} alt={postToShow.user.name} className="h-8 w-8 rounded-full" />
                            <div>
                               <p className="font-bold text-text-primary text-sm">{postToShow.user.name}</p>
                               <p className="text-xs text-text-secondary">{postToShow.user.handle}</p>
                            </div>
                        </div>
                        <p className="text-text-primary whitespace-pre-wrap mt-2 text-sm">{postToShow.content.substring(0, 100)}{postToShow.content.length > 100 ? '...' : ''}</p>
                    </div>

                    <button 
                        onClick={handleCopyLink}
                        className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-colors duration-200"
                    >
                        {copyButtonText}
                    </button>
                    
                    {/* Add other share options here if needed, e.g., social media buttons */}

                </div>
            </div>
        </div>
    );
};
