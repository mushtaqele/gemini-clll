
import React, { useState, useEffect, useCallback } from 'react';
import type { Post } from '../types';
import { getPosts, searchPosts } from '../services/mockSupabase';
import BlogPostCard from '../components/BlogPostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAllPosts = useCallback(async () => {
    setIsLoading(true);
    const fetchedPosts = await getPosts();
    setPosts(fetchedPosts);
    setIsLoading(false);
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    setIsLoading(true);
    const results = await searchPosts(query);
    setPosts(results);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        handleSearch(searchTerm);
      } else {
        fetchAllPosts();
      }
    }, 300); // 300ms debounce delay

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, handleSearch, fetchAllPosts]);

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 dark:text-white">The Gemini Blog</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Insights and stories, powered by AI.</p>
      </div>

      <div className="mb-8 max-w-lg mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.length > 0 ? (
            posts.map(post => <BlogPostCard key={post.id} post={post} />)
          ) : (
            <div className="col-span-full text-center py-16 text-gray-500 dark:text-gray-400">
              <h2 className="text-2xl font-semibold">No posts found</h2>
              <p className="mt-2">Try adjusting your search or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HomePage;
