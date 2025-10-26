
import React, { useState, useEffect } from 'react';
import { type Post } from '../types';
import { CloseIcon } from './Icons';

interface EditPostModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePost: (postId: string, newContent: string) => void;
}

export const EditPostModal: React.FC<EditPostModalProps> = ({ post, isOpen, onClose, onUpdatePost }) => {
    const [content, setContent] = useState(post.content);

    useEffect(() => {
        if (isOpen) {
            setContent(post.content);
            document.body.style.overflow = 'hidden';
        } else {
             document.body.style.overflow = 'unset';
        }
        return () => {
             document.body.style.overflow = 'unset';
        }
    }, [isOpen, post.content]);

    if (!isOpen) return null;

    const handleSave = () => {
        if (content.trim()) {
            onUpdatePost(post.id, content);
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-post-modal-title"
        >
            <div 
                className="bg-background rounded-2xl w-full max-w-xl m-4 flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-3 border-b border-border">
                    <div className="flex items-center">
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-surface">
                            <CloseIcon className="w-5 h-5 text-text-primary"/>
                        </button>
                        <h2 id="edit-post-modal-title" className="text-xl font-bold ml-4">Edit Post</h2>
                    </div>
                     <button
                        onClick={handleSave}
                        disabled={!content.trim() || content === post.content}
                        className="bg-primary text-white font-bold px-5 py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-opacity-90 transition-colors duration-200"
                    >
                        Save
                    </button>
                </div>
                
                <div className="p-4">
                    <div className="flex space-x-4">
                        <img src={post.user.avatarUrl} alt={post.user.name} className="h-12 w-12 rounded-full" />
                        <div className="flex-1">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What's happening?"
                                className="w-full h-40 bg-transparent text-lg placeholder-text-secondary focus:outline-none resize-none"
                                autoFocus
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
