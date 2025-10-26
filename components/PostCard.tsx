import React, { useState, useMemo, useRef, useEffect } from 'react';
import { type Post, type User } from '../types';
import { CommentIcon, RepostIcon, LikeIcon, ShareIcon, MoreIcon, EditIcon } from './Icons';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onOpenCommentModal: (post: Post) => void;
  onRepost: (post: Post) => void;
  onOpenShareModal: (post: Post) => void;
  onOpenEditModal: (post: Post) => void;
  onViewProfile: (handle: string) => void;
  isRepost?: boolean; // Flag to indicate if this is a nested repost view
}

const formatTimestamp = (timestamp: string): string => {
    const now = new Date();
    const postDate = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - postDate.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;
    
    return postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const formatCount = (count: number): string => {
    if (count < 1000) return count.toString();
    if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
    return `${(count / 1000000).toFixed(1)}M`;
}

interface ActionButtonProps {
    icon: React.ReactNode;
    count: number;
    colorClass: string;
    activeColorClass: string;
    onClick: (e: React.MouseEvent) => void;
    isActive: boolean;
    disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, count, colorClass, activeColorClass, onClick, isActive, disabled}) => (
    <div className={`flex items-center group ${colorClass} ${disabled ? 'opacity-50' : ''}`}>
        <button onClick={onClick} disabled={disabled} className={`p-2 rounded-full transition-colors duration-200 ${!disabled && 'group-hover:bg-opacity-10'} ${isActive ? 'bg-opacity-10' : ''} ${activeColorClass}`}>
            {icon}
        </button>
        <span className={`ml-1 text-sm ${!disabled && 'group-hover:text-opacity-100'} ${isActive ? 'text-opacity-100' : 'text-opacity-70'}`}>
            {formatCount(count)}
        </span>
    </div>
);

const PostContent: React.FC<PostCardProps> = ({ post, currentUser, onOpenCommentModal, onRepost, onOpenShareModal, onOpenEditModal, onViewProfile, isRepost }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(post.likes);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const isOwnPost = (post.repostOf || post).user.handle === currentUser.handle;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        if(isLiked) {
            setLikeCount(prev => prev - 1);
        } else {
            setLikeCount(prev => prev + 1);
        }
        setIsLiked(!isLiked);
    };
    
    const handleCommentClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isRepost) return;
        const targetPost = post.repostOf || post;
        onOpenCommentModal(targetPost);
    };

    const handleRepostClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isRepost) return;
        const targetPost = post.repostOf || post;
        onRepost(targetPost);
    };

    const handleShareClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isRepost) return;
        const targetPost = post.repostOf || post;
        onOpenShareModal(targetPost);
    };
    
    const handleMenuClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMenuOpen(prev => !prev);
    };

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onOpenEditModal(post.repostOf || post);
        setIsMenuOpen(false);
    }
    
    const handleProfileClick = (e: React.MouseEvent, handle: string) => {
        e.stopPropagation();
        onViewProfile(handle);
    };

    const formattedTime = useMemo(() => formatTimestamp(post.timestamp), [post.timestamp]);
    const postToShow = post.repostOf || post;

    const mainCardClickAction = () => {
        if (isRepost) return;
        onOpenCommentModal(postToShow);
    };

    return (
        <article className={`flex space-x-4 p-4 border-b border-border ${!isRepost ? 'hover:bg-surface/30 transition-colors duration-200 cursor-pointer' : ''}`}
                 onClick={mainCardClickAction}>
            <div className="flex-shrink-0 z-10">
                <img 
                    src={postToShow.user.avatarUrl} 
                    alt={postToShow.user.name} 
                    className="h-12 w-12 rounded-full hover:opacity-80" 
                    onClick={(e) => handleProfileClick(e, postToShow.user.handle)}
                />
            </div>
            <div className="flex-1">
                {post.repostOf && (
                    <div className="flex items-center text-sm text-text-secondary mb-2">
                        <RepostIcon className="w-4 h-4 mr-2"/>
                        <p className="font-bold hover:underline" onClick={(e) => handleProfileClick(e, post.user.handle)}>{post.user.name}</p>
                        <span className="ml-1">reposted</span>
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="flex items-baseline space-x-2 flex-wrap">
                        <p className="font-bold text-text-primary hover:underline z-10" onClick={(e) => handleProfileClick(e, postToShow.user.handle)}>{postToShow.user.name}</p>
                        <p className="text-sm text-text-secondary" onClick={(e) => handleProfileClick(e, postToShow.user.handle)}>{postToShow.user.handle}</p>
                        <span className="text-sm text-text-secondary">&middot;</span>
                        <p className="text-sm text-text-secondary hover:underline">{formattedTime}</p>
                    </div>
                    <div className="relative z-10" ref={menuRef}>
                        {isOwnPost && !isRepost && (
                             <button onClick={handleMenuClick} className="p-2 rounded-full hover:bg-primary/10 text-text-secondary hover:text-primary">
                                <MoreIcon className="w-5 h-5"/>
                            </button>
                        )}
                        {isMenuOpen && (
                            <div className="absolute top-8 right-0 bg-background border border-border rounded-lg shadow-lg z-20 w-48">
                                <button onClick={handleEditClick} className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-surface flex items-center">
                                    <EditIcon className="w-4 h-4 mr-3" />
                                    Edit Post
                                </button>
                                {/* Add Delete button here later */}
                            </div>
                        )}
                    </div>
                </div>
                
                <p className="text-text-primary whitespace-pre-wrap my-2">{postToShow.content}</p>

                {postToShow.imageUrl && (
                    <div className="mt-3 rounded-2xl border border-border overflow-hidden">
                        <img src={postToShow.imageUrl} alt="Post content" className="w-full h-auto object-cover" />
                    </div>
                )}
                
                {post.repostOf && (
                    <div className="mt-3 border border-border rounded-2xl">
                        <PostContent post={post.repostOf} currentUser={currentUser} onOpenCommentModal={onOpenCommentModal} onRepost={onRepost} onOpenShareModal={onOpenShareModal} onOpenEditModal={onOpenEditModal} onViewProfile={onViewProfile} isRepost={true} />
                    </div>
                )}


                {!isRepost && (
                    <div className="flex justify-between mt-4 max-w-sm text-text-secondary z-10 relative">
                        <ActionButton 
                            icon={<CommentIcon className="w-5 h-5"/>}
                            count={postToShow.commentsCount}
                            colorClass="text-blue-500"
                            activeColorClass="group-hover:bg-blue-500"
                            onClick={handleCommentClick}
                            isActive={false}
                        />
                        <ActionButton 
                            icon={<RepostIcon className="w-5 h-5"/>}
                            count={postToShow.repostsCount}
                            colorClass="text-green-500"
                            activeColorClass="group-hover:bg-green-500"
                            onClick={handleRepostClick}
                            isActive={false}
                        />
                        <ActionButton 
                            icon={<LikeIcon className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />}
                            count={likeCount}
                            colorClass="text-pink-500"
                            activeColorClass="group-hover:bg-pink-500"
                            onClick={handleLike}
                            isActive={isLiked}
                        />
                        <ActionButton 
                            icon={<ShareIcon className="w-5 h-5"/>}
                            count={0}
                            colorClass="text-primary"
                            activeColorClass="group-hover:bg-primary"
                            onClick={handleShareClick}
                            isActive={false}
                        />
                    </div>
                )}
            </div>
        </article>
    )
}

export const PostCard: React.FC<PostCardProps> = (props) => {
    return <PostContent {...props} />;
};
