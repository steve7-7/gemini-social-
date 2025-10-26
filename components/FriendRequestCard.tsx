import React from 'react';
import { type User } from '../types';
import { UserCheckIcon, UserXIcon } from './Icons';

interface FriendRequestCardProps {
  user: User;
  onAccept: () => void;
  onDecline: () => void;
  onViewProfile: () => void;
}

export const FriendRequestCard: React.FC<FriendRequestCardProps> = ({ user, onAccept, onDecline, onViewProfile }) => {
  return (
    <div className="flex items-center p-4 border-b border-border hover:bg-surface/30 transition-colors duration-200">
      <img
        src={user.avatarUrl}
        alt={user.name}
        className="h-12 w-12 rounded-full cursor-pointer"
        onClick={onViewProfile}
      />
      <div className="ml-4 flex-1">
        <p>
          <span
            className="font-bold text-text-primary hover:underline cursor-pointer"
            onClick={onViewProfile}
          >
            {user.name}
          </span>
          <span className="text-text-secondary"> sent you a friend request.</span>
        </p>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={onAccept}
          className="p-2 rounded-full bg-green-500/20 text-green-400 hover:bg-green-500/40"
          aria-label={`Accept friend request from ${user.name}`}
        >
          <UserCheckIcon className="w-6 h-6" />
        </button>
        <button
          onClick={onDecline}
          className="p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/40"
          aria-label={`Decline friend request from ${user.name}`}
        >
          <UserXIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
