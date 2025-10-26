export interface User {
  name: string;
  handle: string;
  avatarUrl: string;
  bannerUrl?: string;
  bio?: string;
  friends?: string[];
  friendRequestsSent?: string[];
  friendRequestsReceived?: string[];
}

export interface Post {
  id: string;
  user: User;
  content: string;
  timestamp: string;
  likes: number;
  commentsCount: number;
  repostsCount: number;
  imageUrl?: string;
  repostOf?: Post;
}

export interface Trend {
    topic: string;
    category: string;
    postsCount: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderHandle: string;
  recipientHandle: string;
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string; // Will be a composite key of user handles
  participant: User;
  lastMessage: Message;
}

export interface Comment {
    id: string;
    user: User;
    content: string;
    timestamp: string;
}
