
import React, { useState, useEffect } from 'react';
import { type User } from '../types';
import { CloseIcon, CameraIcon } from './Icons';

interface EditProfileModalProps {
    currentUser: User;
    isOpen: boolean;
    onClose: () => void;
    onUpdateProfile: (updatedUser: User) => void;
}

const getRandomPic = (seed: string, width: number, height: number) => `https://picsum.photos/seed/${seed}/${width}/${height}`;

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ currentUser, isOpen, onClose, onUpdateProfile }) => {
    const [name, setName] = useState(currentUser.name);
    const [bio, setBio] = useState(currentUser.bio || '');
    const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl);
    const [bannerUrl, setBannerUrl] = useState(currentUser.bannerUrl || '');

    useEffect(() => {
        if (isOpen) {
            setName(currentUser.name);
            setBio(currentUser.bio || '');
            setAvatarUrl(currentUser.avatarUrl);
            setBannerUrl(currentUser.bannerUrl || '');
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
             document.body.style.overflow = 'unset';
        }
    }, [isOpen, currentUser]);

    if (!isOpen) return null;

    const handleSave = () => {
        const updatedUser = {
            ...currentUser,
            name,
            bio,
            avatarUrl,
            bannerUrl,
        };
        onUpdateProfile(updatedUser);
        onClose();
    };
    
    const handleRandomizeAvatar = () => {
        setAvatarUrl(getRandomPic(`${currentUser.handle}-${Date.now()}`, 200, 200));
    };

    const handleRandomizeBanner = () => {
        setBannerUrl(getRandomPic(`${currentUser.handle}-banner-${Date.now()}`, 1500, 500));
    };

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-modal-title"
        >
            <div 
                className="bg-background rounded-2xl w-full max-w-2xl m-4 flex flex-col overflow-hidden max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-3 border-b border-border">
                    <div className="flex items-center">
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-surface">
                            <CloseIcon className="w-5 h-5 text-text-primary"/>
                        </button>
                        <h2 id="edit-profile-modal-title" className="text-xl font-bold ml-4">Edit Profile</h2>
                    </div>
                    <button onClick={handleSave} className="bg-primary text-white font-bold px-5 py-2 rounded-full hover:bg-opacity-90 transition-colors duration-200">
                        Save
                    </button>
                </div>

                <div className="overflow-y-auto">
                    <div className="h-48 bg-surface relative group">
                        {bannerUrl && <img src={bannerUrl} alt="Banner" className="w-full h-full object-cover"/>}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                             <button onClick={handleRandomizeBanner} className="text-white p-2 rounded-full bg-black/50 hover:bg-black/70 mr-2" aria-label="Randomize banner image">
                                <CameraIcon className="w-6 h-6"/>
                             </button>
                        </div>
                    </div>
                    <div className="px-4 -mt-16">
                         <div className="relative h-32 w-32 rounded-full border-4 border-background group">
                             <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover rounded-full"/>
                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={handleRandomizeAvatar} className="text-white p-2 rounded-full bg-black/50 hover:bg-black/70" aria-label="Randomize profile image">
                                    <CameraIcon className="w-6 h-6"/>
                                </button>
                            </div>
                         </div>
                    </div>
                    
                    <div className="p-4 space-y-6">
                        <div>
                             <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Name</label>
                             <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full bg-surface border border-border rounded-md p-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"/>
                        </div>
                         <div>
                             <label htmlFor="bio" className="block text-sm font-medium text-text-secondary">Bio</label>
                             <textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} rows={3} className="mt-1 w-full bg-surface border border-border rounded-md p-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
