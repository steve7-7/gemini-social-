
import React from 'react';
import { GeminiLogo } from './Icons';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center">
      <div className="w-full max-w-sm p-8 bg-surface rounded-2xl shadow-lg text-center">
        <div className="flex justify-center mb-6">
          <GeminiLogo className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Welcome to Gemini Social</h1>
        <p className="text-text-secondary mb-8">
          A social media prototype powered by the Gemini API.
        </p>
        <button
          onClick={onLogin}
          className="w-full bg-primary text-white font-bold text-lg py-3 rounded-full hover:bg-opacity-90 transition-all duration-200 transform hover:scale-105"
        >
          Login as You
        </button>
      </div>
    </div>
  );
};
