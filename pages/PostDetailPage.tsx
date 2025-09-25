
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Post } from '../types';
import { getPostById } from '../services/mockSupabase';
import { generateSummary } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';
import CommentSection from '../components/CommentSection';
import { ArrowLeftIcon, SparklesIcon, UserIcon, CalendarIcon } from '@heroicons/react/24/outline';

const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  const fetchPost = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    const fetchedPost = await getPostById(id);
    setPost(fetchedPost || null);
    setIsLoading(false);
  }, [id]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  const handleGenerateSummary = async () => {
    if (!post) return;
    setIsSummaryLoading(true);
    setSummary('');
    const generated = await generateSummary(post.content);
    setSummary(generated);
    setIsSummaryLoading(false);
  };
  
  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><LoadingSpinner size="lg" /></div>;
  }

  if (!post) {
    return <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Post not found</h2>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">Go back home</Link>
    </div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline mb-8">
        <ArrowLeftIcon className="w-5 h-5"/>
        Back to all posts
      </Link>

      <article>
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 dark:text-white mb-4">{post.title}</h1>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <img src={post.author.avatarUrl} alt={post.author.name} className="w-8 h-8 rounded-full mr-3" />
            <div className="flex items-center mr-4">
              <UserIcon className="w-4 h-4 mr-1.5"/>
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center">
              <CalendarIcon className="w-4 h-4 mr-1.5"/>
              <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString()}</time>
            </div>
          </div>
        </header>

        <div className="my-8 p-6 bg-indigo-50 dark:bg-gray-800 border border-indigo-200 dark:border-gray-700 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
                <SparklesIcon className="w-5 h-5"/>
                AI-Generated Summary
              </h3>
              {summary && <p className="mt-2 text-indigo-700 dark:text-indigo-300">{summary}</p>}
              {isSummaryLoading && <div className="mt-4"><LoadingSpinner size="sm"/></div>}
            </div>
            <button 
              onClick={handleGenerateSummary}
              disabled={isSummaryLoading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium disabled:bg-indigo-400"
            >
              {isSummaryLoading ? 'Generating...' : (summary ? 'Regenerate' : 'Generate')}
            </button>
          </div>
        </div>
        
        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-serif prose-a:text-indigo-600 hover:prose-a:underline">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </article>

      <CommentSection postId={post.id} />
    </div>
  );
};

export default PostDetailPage;
