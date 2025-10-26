import React from 'react';
import { type User } from '../types';
import { FriendRequestCard } from './FriendRequestCard';
import { NotificationsIcon } from './Icons';

interface NotificationsPageProps {
  currentUser: User;
  allUsers: User[];
  onAccept: (senderHandle: string) => void;
  onDecline: (senderHandle: string) => void;
  onViewProfile: (handle: string) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ currentUser, allUsers, onAccept, onDecline, onViewProfile }) => {
  const friendRequests = (currentUser.friendRequestsReceived || [])
    .map(handle => allUsers.find(user => user.handle === handle))
    .filter((user): user is User => !!user);

  return (
    <div>
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md p-4 border-b border-border">
        <h2 className="text-xl font-bold">Notifications</h2>
      </div>

      <div>
        {friendRequests.length > 0 ? (
          friendRequests.map(user => (
            <FriendRequestCard
              key={user.handle}
              user={user}
              onAccept={() => onAccept(user.handle)}
              onDecline={() => onDecline(user.handle)}
              onViewProfile={() => onViewProfile(user.handle)}
            />
          ))
        ) : (
          <div className="text-center p-8 text-text-secondary flex flex-col items-center">
            <NotificationsIcon className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-bold text-text-primary">No new notifications</h3>
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};
