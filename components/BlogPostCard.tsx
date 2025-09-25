
import React from 'react';
import { Link } from 'react-router-dom';
import type { Post } from '../types';
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline';

interface BlogPostCardProps {
  post: Post;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
  const excerpt = post.content.split('\n').find(line => line.trim().length > 0 && !line.startsWith('#'))?.substring(0, 150) + '...' || 'No content preview available.';

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <div className="flex items-center mr-4">
            <UserIcon className="w-4 h-4 mr-1.5"/>
            <span>{post.author.name}</span>
          </div>
          <div className="flex items-center">
             <CalendarIcon className="w-4 h-4 mr-1.5"/>
            <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString()}</time>
          </div>
        </div>
        <h2 className="text-2xl font-bold font-serif text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          <Link to={`/post/${post.id}`} className="stretched-link">
            {post.title}
          </Link>
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {excerpt}
        </p>
      </div>
    </article>
  );
};

export default BlogPostCard;
