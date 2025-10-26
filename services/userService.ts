import { fetchMockConversations } from './geminiService';
import { type User } from '../types';

const USERS_KEY = 'allUsers';

export const initializeUsers = async (currentUser: User): Promise<User[]> => {
    const existingUsersJson = localStorage.getItem(USERS_KEY);
    if (existingUsersJson) {
        try {
            const users = JSON.parse(existingUsersJson) as User[];
            // Ensure currentUser is in the list and up-to-date
            const currentUserInList = users.find(u => u.handle === currentUser.handle);
            if (!currentUserInList) {
                const updatedUsers = [...users, currentUser];
                updateUsers(updatedUsers);
                return updatedUsers;
            }
            return users;
        } catch (e) {
            console.error("Error parsing users from localStorage", e);
        }
    }

    try {
        const { users: mockUsers } = await fetchMockConversations();
        const allUsers = [currentUser, ...mockUsers].map(u => ({
            ...u,
            friends: u.friends || [],
            friendRequestsSent: u.friendRequestsSent || [],
            friendRequestsReceived: u.friendRequestsReceived || [],
        }));
        
        localStorage.setItem(USERS_KEY, JSON.stringify(allUsers));
        return allUsers;
    } catch (error) {
        console.error("Failed to initialize users with mock data:", error);
        const defaultUsers = [{...currentUser, friends: [], friendRequestsSent: [], friendRequestsReceived: []}];
        localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
        return defaultUsers;
    }
};

export const getAllUsers = (): User[] => {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
};

export const updateUsers = (users: User[]): void => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};
