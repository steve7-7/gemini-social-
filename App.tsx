import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { Feed } from './components/Feed';
import { MessagesPage } from './components/MessagesPage';
import { CommentModal } from './components/CommentModal';
import { ShareModal } from './components/ShareModal';
import { EditPostModal } from './components/EditPostModal';
import { Toast } from './components/Toast';
import { ProfilePage } from './components/ProfilePage';
import { EditProfileModal } from './components/EditProfileModal';
import { LoginPage } from './components/LoginPage';
import { NotificationsPage } from './components/NotificationsPage';
import { type Post, type User } from './types';
import { fetchSocialMediaPosts } from './services/geminiService';
import * as userService from './services/userService';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'home' | 'explore' | 'notifications' | 'messages' | 'profile' | 'more'>('home');
  
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [commentingOnPost, setCommentingOnPost] = useState<Post | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [sharingPost, setSharingPost] = useState<Post | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Effect for persisting the current user
  useEffect(() => {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // Effect for initializing all users and posts
  useEffect(() => {
    const initializeApp = async () => {
        if (currentUser) {
            setLoading(true);
            const users = await userService.initializeUsers(currentUser);
            setAllUsers(users);
            // Update currentUser from the full list to ensure it has all fields
            const updatedCurrentUser = users.find(u => u.handle === currentUser.handle);
            if (updatedCurrentUser) {
                setCurrentUser(updatedCurrentUser);
            }
            await loadPosts();
            setLoading(false);
        }
    };
    initializeApp();
  }, [currentUser?.handle]); // Re-run if login changes

  const handleLogin = () => {
    const defaultUser = {
      name: 'You',
      handle: '@you',
      avatarUrl: 'https://picsum.photos/seed/you/200',
      bannerUrl: 'https://picsum.photos/seed/you_banner/1500/500',
      bio: 'Just a user trying out Gemini Social! Click "Edit Profile" to make this your own.',
    };
    setCurrentUser(defaultUser);
    setView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPosts([]);
    setAllUsers([]);
    setViewingUser(null);
    localStorage.removeItem('allUsers');
  };

  const loadPosts = useCallback(async () => {
    try {
      setError(null);
      const fetchedPosts = await fetchSocialMediaPosts();
      setPosts(fetchedPosts);
    } catch (err) {
      setError('Failed to fetch posts. Please try again later.');
      console.error(err);
    }
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    setTimeout(() => setIsToastVisible(false), 3000);
  };

  const handleCreatePost = (content: string) => {
    if (!currentUser) return;
    const newPost: Post = {
      id: new Date().toISOString(),
      user: currentUser,
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      commentsCount: 0,
      repostsCount: 0,
    };
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };
  
  // --- Modal Handlers ---
  const handleOpenCommentModal = (post: Post) => { setCommentingOnPost(post); setIsCommentModalOpen(true); };
  const handleCloseCommentModal = () => { setIsCommentModalOpen(false); setCommentingOnPost(null); };
  const handleAddComment = (postId: string) => setPosts(posts => posts.map(p => p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p));
  const handleOpenShareModal = (post: Post) => { setSharingPost(post); setIsShareModalOpen(true); };
  const handleCloseShareModal = () => { setIsShareModalOpen(false); setSharingPost(null); };
  const handleOpenEditModal = (post: Post) => { setEditingPost(post); setIsEditModalOpen(true); };
  const handleCloseEditModal = () => { setIsEditModalOpen(false); setEditingPost(null); };
  const handleUpdatePost = (postId: string, newContent: string) => { setPosts(posts => posts.map(p => p.id === postId ? { ...p, content: newContent } : p)); showToast('Post updated successfully!'); };
  const handleOpenEditProfileModal = () => setIsEditProfileModalOpen(true);
  const handleCloseEditProfileModal = () => setIsEditProfileModalOpen(false);
  
  const handleRepost = (post: Post) => {
    if (!currentUser) return;
     setPosts(posts => posts.map(p => p.id === post.id ? { ...p, repostsCount: p.repostsCount + 1 } : p));
    const newRepost: Post = { id: `repost-${post.id}-${new Date().toISOString()}`, user: currentUser, content: '', timestamp: new Date().toISOString(), likes: 0, commentsCount: 0, repostsCount: 0, repostOf: post };
    setPosts(prevPosts => [newRepost, ...prevPosts]);
    showToast('Post reposted successfully!');
  };
  
  // --- Profile and User Handlers ---
  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    const updatedUsers = allUsers.map(u => u.handle === updatedUser.handle ? updatedUser : u);
    setAllUsers(updatedUsers);
    userService.updateUsers(updatedUsers);
    showToast('Profile updated successfully!');
  };

  const handleViewProfile = (handle: string) => {
    const userToView = allUsers.find(u => u.handle === handle);
    if (userToView) {
        setViewingUser(userToView);
        setView('profile');
    }
  };
  
  const handleViewOwnProfile = () => {
    setViewingUser(null);
    setView('profile');
  };

  const updateUsersAndPersist = (updatedUsers: User[]) => {
    setAllUsers(updatedUsers);
    userService.updateUsers(updatedUsers);
    const updatedCurrentUser = updatedUsers.find(u => u.handle === currentUser?.handle);
    if(updatedCurrentUser) setCurrentUser(updatedCurrentUser);
  }

  const handleSendFriendRequest = (recipientHandle: string) => {
    if (!currentUser) return;
    const updatedUsers = allUsers.map(user => {
        if (user.handle === currentUser.handle) {
            return { ...user, friendRequestsSent: [...(user.friendRequestsSent || []), recipientHandle] };
        }
        if (user.handle === recipientHandle) {
            return { ...user, friendRequestsReceived: [...(user.friendRequestsReceived || []), currentUser.handle] };
        }
        return user;
    });
    updateUsersAndPersist(updatedUsers);
    showToast("Friend request sent!");
  };

  const handleAcceptFriendRequest = (senderHandle: string) => {
     if (!currentUser) return;
     const updatedUsers = allUsers.map(user => {
        // Add to current user's friends and remove from received requests
        if (user.handle === currentUser.handle) {
            return { 
                ...user, 
                friends: [...(user.friends || []), senderHandle],
                friendRequestsReceived: (user.friendRequestsReceived || []).filter(h => h !== senderHandle),
            };
        }
        // Add to sender's friends and remove from sent requests
        if (user.handle === senderHandle) {
            return { 
                ...user,
                friends: [...(user.friends || []), currentUser.handle],
                friendRequestsSent: (user.friendRequestsSent || []).filter(h => h !== currentUser.handle),
            };
        }
        return user;
    });
    updateUsersAndPersist(updatedUsers);
    showToast("Friend request accepted!");
  };

  const handleDeclineFriendRequest = (senderHandle: string) => {
    if (!currentUser) return;
     const updatedUsers = allUsers.map(user => {
        if (user.handle === currentUser.handle) {
            return { ...user, friendRequestsReceived: (user.friendRequestsReceived || []).filter(h => h !== senderHandle) };
        }
        if (user.handle === senderHandle) {
            return { ...user, friendRequestsSent: (user.friendRequestsSent || []).filter(h => h !== currentUser.handle) };
        }
        return user;
    });
    updateUsersAndPersist(updatedUsers);
    showToast("Friend request declined.");
  };

  const renderMainContent = () => {
    if (!currentUser) return null;
    switch (view) {
      case 'home':
        return <Feed posts={posts} loading={loading} error={error} currentUser={currentUser} onCreatePost={handleCreatePost} onRefresh={loadPosts} onOpenCommentModal={handleOpenCommentModal} onRepost={handleRepost} onOpenShareModal={handleOpenShareModal} onOpenEditModal={handleOpenEditModal} onViewProfile={handleViewProfile} />;
      case 'messages':
        return <MessagesPage currentUser={currentUser} />;
      case 'profile':
        const userToDisplay = viewingUser || currentUser;
        const userPosts = posts.filter( p => p.user.handle === userToDisplay.handle || (p.repostOf && p.user.handle === userToDisplay.handle));
        return <ProfilePage user={userToDisplay} currentUser={currentUser} posts={userPosts} onEditProfile={handleOpenEditProfileModal} onOpenCommentModal={handleOpenCommentModal} onRepost={handleRepost} onOpenShareModal={handleOpenShareModal} onOpenEditModal={handleOpenEditModal} onSendFriendRequest={handleSendFriendRequest} onViewProfile={handleViewProfile} />;
      case 'notifications':
        return <NotificationsPage currentUser={currentUser} allUsers={allUsers} onAccept={handleAcceptFriendRequest} onDecline={handleDeclineFriendRequest} onViewProfile={handleViewProfile} />;
      default:
        return <div className="p-8 text-center text-text-secondary h-screen"><h2 className="text-2xl font-bold mb-2">{view.charAt(0).toUpperCase() + view.slice(1)}</h2><p>This feature is not yet implemented.</p></div>;
    }
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Header />
      <Toast message={toastMessage} isVisible={isToastVisible} />
      <main className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-10">
          <LeftSidebar user={currentUser} activeView={view} setView={setView} onViewOwnProfile={handleViewOwnProfile} onLogout={handleLogout} />
          <div className="col-span-10 md:col-span-8 lg:col-span-5 border-x border-border">
            {renderMainContent()}
          </div>
          <RightSidebar />
        </div>
      </main>
      {isCommentModalOpen && commentingOnPost && <CommentModal post={commentingOnPost} isOpen={isCommentModalOpen} onClose={handleCloseCommentModal} currentUser={currentUser} onAddComment={handleAddComment} onViewProfile={handleViewProfile} />}
      {isShareModalOpen && <ShareModal post={sharingPost} isOpen={isShareModalOpen} onClose={handleCloseShareModal}/>}
      {isEditModalOpen && editingPost && <EditPostModal post={editingPost} isOpen={isEditModalOpen} onClose={handleCloseEditModal} onUpdatePost={handleUpdatePost} />}
      {isEditProfileModalOpen && <EditProfileModal currentUser={currentUser} isOpen={isEditProfileModalOpen} onClose={handleCloseEditProfileModal} onUpdateProfile={handleUpdateProfile} />}
    </div>
  );
};

export default App;
