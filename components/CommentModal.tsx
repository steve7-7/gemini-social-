import React, { useState, useEffect, useCallback } from 'react';
import { type Post, type Comment, type User } from '../types';
import { PostCard } from './PostCard';
import { CloseIcon, SendIcon } from './Icons';
import { fetchCommentsForPost } from '../services/geminiService';

interface CommentModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onAddComment: (postId: string) => void;
  onViewProfile: (handle: string) => void;
}

const CommentItem: React.FC<{ comment: Comment }> = ({ comment }) => (
    <div className="flex space-x-3 py-3 border-b border-border">
        <img src={comment.user.avatarUrl} alt={comment.user.name} className="h-10 w-10 rounded-full" />
        <div className="flex-1">
            <div className="flex items-baseline space-x-1">
                <p className="font-bold text-text-primary">{comment.user.name}</p>
                <p className="text-sm text-text-secondary">{comment.user.handle}</p>
            </div>
            <p className="text-text-primary">{comment.content}</p>
        </div>
    </div>
);


export const CommentModal: React.FC<CommentModalProps> = ({ post, isOpen, onClose, currentUser, onAddComment, onViewProfile }) => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState('');

    const loadComments = useCallback(async () => {
        if (!post) return;
        try {
            setLoading(true);
            const fetchedComments = await fetchCommentsForPost(post.content);
            setComments(fetchedComments);
        } catch (error) {
            console.error("Failed to fetch comments", error);
        } finally {
            setLoading(false);
        }
    }, [post]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            loadComments();
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
             document.body.style.overflow = 'unset';
        }
    }, [isOpen, loadComments]);

    if (!isOpen) return null;

    const handleSubmitComment = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newComment.trim()) return;

        const commentToAdd: Comment = {
            id: new Date().toISOString(),
            user: currentUser,
            content: newComment.trim(),
            timestamp: new Date().toISOString()
        };

        setComments(prev => [commentToAdd, ...prev]);
        setNewComment('');
        onAddComment(post.id);
    };

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="comment-modal-title"
        >
            <div 
                className="bg-background rounded-2xl w-full max-w-2xl h-[90vh] max-h-[800px] flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center p-3 border-b border-border">
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-surface">
                        <CloseIcon className="w-5 h-5 text-text-primary"/>
                    </button>
                    <h2 id="comment-modal-title" className="text-xl font-bold ml-4">Post</h2>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                    <PostCard post={post} currentUser={currentUser} onOpenCommentModal={() => {}} onRepost={() => {}} onOpenShareModal={() => {}} onOpenEditModal={()=>{}} onViewProfile={() => {}} isRepost={true}/>
                    
                    <div className="p-4">
                        <h3 className="font-bold text-lg mb-2">Comments</h3>
                        {loading ? (
                            <p className="text-text-secondary text-center py-4">Loading comments...</p>
                        ) : (
                            comments.map(comment => <CommentItem key={comment.id} comment={comment}/>)
                        )}
                    </div>
                </div>

                <div className="p-4 border-t border-border bg-background">
                    <form onSubmit={handleSubmitComment} className="flex items-center space-x-3">
                        <img src={currentUser.avatarUrl} alt="Your avatar" className="w-10 h-10 rounded-full"/>
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Post your reply"
                            className="w-full bg-surface rounded-full py-2 px-4 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                            aria-label="Reply input"
                        />
                        <button type="submit" disabled={!newComment.trim()} className="p-2 bg-primary rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-opacity-90" aria-label="Send reply">
                            <SendIcon className="w-6 h-6" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
