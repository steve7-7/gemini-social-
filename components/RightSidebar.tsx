
import React, { useState, useEffect } from 'react';
import { SearchIcon, MoreIcon } from './Icons';
import { fetchTrendingTopics } from '../services/geminiService';
import { type Trend } from '../types';

const TrendItem: React.FC<{ trend: Trend }> = ({ trend }) => (
    <div className="p-3 hover:bg-surface/50 transition-colors duration-200 cursor-pointer flex justify-between items-center">
        <div>
            <p className="text-sm text-text-secondary">{trend.category}</p>
            <p className="font-bold text-text-primary">{trend.topic}</p>
            <p className="text-sm text-text-secondary">{trend.postsCount}</p>
        </div>
        <MoreIcon className="w-5 h-5 text-text-secondary"/>
    </div>
);

export const RightSidebar: React.FC = () => {
    const [trends, setTrends] = useState<Trend[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTrends = async () => {
            try {
                setLoading(true);
                const fetchedTrends = await fetchTrendingTopics();
                setTrends(fetchedTrends);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadTrends();
    }, []);

  return (
    <aside className="col-span-3 hidden lg:block h-screen sticky top-0 px-4 py-2">
      <div className="relative mb-4">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-surface rounded-full py-2 pl-10 pr-4 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="bg-surface rounded-2xl">
        <h2 className="text-xl font-extrabold p-4">Trends for you</h2>
        {loading ? (
             Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="p-3 animate-pulse">
                    <div className="h-4 bg-gray-700 rounded w-1/4 mb-2"></div>
                    <div className="h-5 bg-gray-600 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                </div>
            ))
        ) : (
            trends.map((trend, i) => <TrendItem key={i} trend={trend} />)
        )}
        <div className="p-4 text-primary hover:bg-surface/50 rounded-b-2xl transition-colors duration-200 cursor-pointer">
            Show more
        </div>
      </div>
    </aside>
  );
};
