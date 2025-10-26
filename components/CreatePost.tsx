
import React, { useState } from 'react';
import { type User } from '../types';
import { ImageIcon } from './Icons';

interface CreatePostProps {
  currentUser: User;
  onCreatePost: (content: string) => void;
}

export const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onCreatePost }) => {
  const [content, setContent] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onCreatePost(content);
      setContent('');
    }
  };

  return (
    <div className="flex space-x-4">
      <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-12 w-12 rounded-full" />
      <div className="flex-1">
        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="What's happening?"
            className="w-full bg-transparent text-xl placeholder-text-secondary focus:outline-none resize-none"
            rows={content.length > 50 || isFocused ? 3 : 1}
          />
          <div className="flex items-center justify-between pt-2 border-t border-transparent" style={{borderColor: isFocused ? 'var(--border-color)' : 'transparent'}}>
             <div className="flex space-x-2">
                <button type="button" className="p-2 text-primary rounded-full hover:bg-primary/10">
                    <ImageIcon className="w-5 h-5"/>
                </button>
                 {/* Add other icons for polls, gifs, etc. here */}
            </div>
            <button
              type="submit"
              disabled={!content.trim()}
              className="bg-primary text-white font-bold px-5 py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-opacity-90 transition-colors duration-200"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
