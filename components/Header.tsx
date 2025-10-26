
import React from 'react';
import { GeminiLogo } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto max-w-7xl h-14 flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
            <GeminiLogo className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-text-primary hidden sm:block">Gemini Social</h1>
        </div>
        <div className="flex-1 max-w-md mx-4">
            {/* Mock search bar */}
        </div>
        <div>
            {/* Mock profile button */}
        </div>
      </div>
    </header>
  );
};
