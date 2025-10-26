import React from 'react';
import { type User, type Post } from '../types';
import { PostCard } from './PostCard';
import { UserPlusIcon } from './Icons';

interface ProfilePageProps {
    user: User;
    currentUser: User;
    posts: Post[];
    onEditProfile: () => void;
    onSendFriendRequest: (recipientHandle: string) => void;
    onOpenCommentModal: (post: Post) => void;
    onRepost: (post: Post) => void;
    onOpenShareModal: (post: Post) => void;
    onOpenEditModal: (post: Post) => void;
    onViewProfile: (handle: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, currentUser, posts, onEditProfile, onSendFriendRequest, onOpenCommentModal, onRepost, onOpenShareModal, onOpenEditModal, onViewProfile }) => {
    
    const isCurrentUserProfile = user.handle === currentUser.handle;

    const renderFriendshipButton = () => {
        if (isCurrentUserProfile) {
            return (
                <button 
                    onClick={onEditProfile}
                    className="border border-text-secondary text-text-primary font-bold px-4 py-2 rounded-full hover:bg-surface transition-colors duration-200"
                >
                    Edit Profile
                </button>
            );
        }
        
        const areFriends = currentUser.friends?.includes(user.handle);
        const requestSent = currentUser.friendRequestsSent?.includes(user.handle);

        if (areFriends) {
            return (
                 <button className="bg-primary/50 text-white font-bold px-4 py-2 rounded-full cursor-default">
                    Friends
                </button>
            );
        }

        if (requestSent) {
            return (
                <button className="border border-text-secondary text-text-primary font-bold px-4 py-2 rounded-full cursor-default opacity-70">
                    Request Sent
                </button>
            );
        }

        return (
             <button 
                onClick={() => onSendFriendRequest(user.handle)}
                className="bg-primary text-white font-bold px-4 py-2 rounded-full hover:bg-opacity-90 transition-colors duration-200 flex items-center"
            >
                <UserPlusIcon className="w-5 h-5 mr-2" />
                Add Friend
            </button>
        );
    };

    return (
        <div>
            <div className="border-b border-border">
                <div 
                    className="h-48 bg-surface relative bg-cover bg-center" 
                    style={{backgroundImage: `url(${user.bannerUrl})`}}
                    aria-label="User banner"
                >
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start">
                        <div className="h-32 w-32 rounded-full border-4 border-background -mt-20 overflow-hidden">
                            <img 
                                src={user.avatarUrl} 
                                alt={user.name} 
                                className="h-full w-full object-cover"
                            />
                        </div>
                        {renderFriendshipButton()}
                    </div>
                    <div className="mt-4">
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-text-secondary">{user.handle}</p>
                        <p className="mt-2 whitespace-pre-wrap">{user.bio}</p>
                    </div>
                    <div className="flex space-x-4 mt-4 text-text-secondary">
                        <p><span className="font-bold text-text-primary">{posts.length}</span> Posts</p>
                        <p><span className="font-bold text-text-primary">{user.friends?.length || 0}</span> Following</p>
                    </div>
                </div>
            </div>
             <div>
                {posts.map(post => (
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
                 {posts.length === 0 && (
                    <div className="text-center p-8 text-text-secondary">
                        <p>This user hasn't posted anything yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
