
import { GoogleGenAI, Type } from "@google/genai";
import { type Post, type Trend, type User, type Comment } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const postSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        user: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                handle: { type: Type.STRING },
                avatarUrl: { type: Type.STRING },
                bannerUrl: { type: Type.STRING, description: "Optional URL for user's banner image. Use picsum.photos for placeholders." },
                bio: { type: Type.STRING, description: "A short, optional user biography." },
            },
            required: ['name', 'handle', 'avatarUrl']
        },
        content: { type: Type.STRING },
        timestamp: { type: Type.STRING, description: "An ISO 8601 timestamp string for when the post was created." },
        likes: { type: Type.INTEGER },
        commentsCount: { type: Type.INTEGER },
        repostsCount: { type: Type.INTEGER },
        imageUrl: { type: Type.STRING, description: "Optional URL for an image in the post. Use picsum.photos for placeholders if needed." },
    },
    required: ['id', 'user', 'content', 'timestamp', 'likes', 'commentsCount', 'repostsCount']
};

const trendSchema = {
    type: Type.OBJECT,
    properties: {
        topic: { type: Type.STRING, description: "The trending topic or hashtag." },
        category: { type: Type.STRING, description: "The category of the trend, e.g., 'Technology', 'Gaming'." },
        postsCount: { type: Type.STRING, description: "The number of posts, formatted like '15.2K posts'." },
    },
    required: ['topic', 'category', 'postsCount'],
};

export const fetchSocialMediaPosts = async (): Promise<Post[]> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate a JSON array of 10 realistic and diverse social media posts for a tech and design-focused social network. Ensure user handles start with '@'. Use picsum.photos for avatar and image URLs. Vary the content between short thoughts, project updates, and questions.",
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: postSchema,
            },
        },
    });

    const jsonText = response.text.trim();
    const posts = JSON.parse(jsonText);
    return posts as Post[];
  } catch (error) {
    console.error("Error fetching social media posts:", error);
    throw new Error("Failed to generate posts from Gemini API.");
  }
};

export const fetchTrendingTopics = async (): Promise<Trend[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Generate a JSON array of 5 trending topics for a social media site focused on technology, design, and AI.",
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: trendSchema,
                },
            },
        });
        const jsonText = response.text.trim();
        const trends = JSON.parse(jsonText);
        return trends as Trend[];
    } catch(error) {
        console.error("Error fetching trending topics:", error);
        throw new Error("Failed to generate trends from Gemini API.");
    }
}

const commentSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        user: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                handle: { type: Type.STRING },
                avatarUrl: { type: Type.STRING },
            },
            required: ['name', 'handle', 'avatarUrl']
        },
        content: { type: Type.STRING },
        timestamp: { type: Type.STRING, description: "An ISO 8601 timestamp string, chronologically ordered." },
    },
    required: ['id', 'user', 'content', 'timestamp']
};

export const fetchCommentsForPost = async (postContent: string): Promise<Comment[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a JSON array of 3-5 realistic and diverse comments for a social media post that says: "${postContent}". Ensure user handles start with '@'. Use unique picsum.photos for avatar URLs. Comments should vary in tone (e.g., supportive, inquisitive, humorous).`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: commentSchema,
                },
            },
        });
        const jsonText = response.text.trim();
        const comments = JSON.parse(jsonText);
        return comments as Comment[];
    } catch(error) {
        console.error("Error fetching comments:", error);
        throw new Error("Failed to generate comments from Gemini API.");
    }
};


// New schemas for mock conversations
const mockUserSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING },
        handle: { type: Type.STRING, description: "Must start with '@' and be unique." },
        avatarUrl: { type: Type.STRING, description: "Use a unique seed with picsum.photos, e.g., 'https://picsum.photos/seed/somehandle/200'" },
        bannerUrl: { type: Type.STRING, description: "URL for user's banner. Use picsum.photos, e.g., 'https://picsum.photos/seed/somehandle_banner/1500/500'" },
        bio: { type: Type.STRING, description: "A short, realistic user biography, e.g., 'Building the future of UI.' or 'Coffee and code.'" },
    },
    required: ['name', 'handle', 'avatarUrl', 'bannerUrl', 'bio']
};

const mockMessageSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: "A unique ID for the message." },
        senderHandle: { type: Type.STRING, description: "The handle of the sender, e.g., '@you' or a generated user handle." },
        recipientHandle: { type: Type.STRING, description: "The handle of the recipient." },
        content: { type: Type.STRING, description: "The content of the message." },
        timestamp: { type: Type.STRING, description: "An ISO 8601 timestamp string, in chronological order for conversations." },
    },
    required: ['id', 'senderHandle', 'recipientHandle', 'content', 'timestamp']
};

interface MockConversationData {
    users: User[];
    messages: Array<{
        id: string;
        senderHandle: string;
        recipientHandle: string;
        content: string;
        timestamp: string;
    }>;
}


export const fetchMockConversations = async (): Promise<MockConversationData> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a JSON object with two keys: "users" and "messages".
- "users": An array of 5 realistic and diverse user profiles for a tech and design-focused social network. Include a bannerUrl and bio for each user.
- "messages": An array of 20 realistic direct messages forming conversations between '@you' and the 5 generated users. 
Ensure messages are conversational, cover topics like project collaboration, design feedback, and casual chat.
Timestamps for messages within a conversation must be chronological. Make sure '@you' is both a sender and recipient across different messages.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        users: {
                            type: Type.ARRAY,
                            items: mockUserSchema,
                        },
                        messages: {
                            type: Type.ARRAY,
                            items: mockMessageSchema,
                        }
                    },
                    required: ['users', 'messages']
                },
            },
        });

        const jsonText = response.text.trim();
        const data = JSON.parse(jsonText);
        return data as MockConversationData;
    } catch (error) {
        console.error("Error fetching mock conversations:", error);
        throw new Error("Failed to generate mock conversations from Gemini API.");
    }
};
