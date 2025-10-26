import React from 'react';
import { PostCard } from './PostCard';
import { CreatePost } from './CreatePost';
import { RefreshIcon } from './Icons';
import { type Post, type User } from '../types';

interface FeedProps {
  posts: Post[];
  loading: boolean;
  error: string | null;
  currentUser: User;
  onCreatePost: (content: string) => void;
  onRefresh: () => void;
  onOpenCommentModal: (post: Post) => void;
  onRepost: (post: Post) => void;
  onOpenShareModal: (post: Post) => void;
  onOpenEditModal: (post: Post) => void;
  onViewProfile: (handle: string) => void;
}

export const Feed: React.FC<FeedProps> = ({ posts, loading, error, currentUser, onCreatePost, onRefresh, onOpenCommentModal, onRepost, onOpenShareModal, onOpenEditModal, onViewProfile }) => {
  return (
    <div>
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md p-4 border-b border-border flex justify-between items-center">
        <h2 className="text-xl font-bold">Home</h2>
        <button onClick={onRefresh} disabled={loading} className="p-2 rounded-full hover:bg-primary/10 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            <RefreshIcon className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      <div className="border-b border-border p-4">
        <CreatePost currentUser={currentUser} onCreatePost={onCreatePost} />
      </div>
      <div>
        {loading && (
          <div className="text-center p-8 text-text-secondary">
            <p>Loading posts...</p>
          </div>
        )}
        {error && (
          <div className="p-4 m-4 bg-red-900/50 border border-red-500 rounded-lg text-center">
            <p className="text-red-300">{error}</p>
          </div>
        )}
        {!loading && !error && posts.map(post => (
          <PostCard 
            key={post.id} 
            post={post}
            currentUser={currentUser}
            onOpenCommentModal={onOpenCommentModal}
            onRepost={onRepost}
            onOpenShareModal={onOpenShareModal}
            onOpenEditModal={onOpenEditModal}
            onViewProfile={onViewProfile}
            />
        ))}
        {!loading && !error && posts.length === 0 && (
            <div className="text-center p-8 text-text-secondary">
                <p>No posts yet. Be the first to share something!</p>
            </div>
        )}
      </div>
    </div>
  );
};
