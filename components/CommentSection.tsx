
import React, { useState, useEffect } from 'react';
import type { Comment } from '../types';
import { useUser, SignedIn } from '../contexts/AuthContext';
import { getCommentsByPostId, createComment } from '../services/mockSupabase';
import LoadingSpinner from './LoadingSpinner';

interface CommentSectionProps {
  postId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const { user } = useUser();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      setIsLoading(true);
      const fetchedComments = await getCommentsByPostId(postId);
      setComments(fetchedComments);
      setIsLoading(false);
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setIsSubmitting(true);
    try {
      const created = await createComment(postId, newComment, user);
      setComments(prev => [...prev, created]);
      setNewComment('');
    } catch (error) {
      console.error("Failed to post comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold font-serif mb-6 dark:text-white">Comments ({comments.length})</h3>
      
      {isLoading ? (
        <div className="flex justify-center py-8"><LoadingSpinner /></div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-4">
              <img src={comment.author.avatarUrl} alt={comment.author.name} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{comment.author.name}</p>
                  <p className="text-gray-700 dark:text-gray-300">{comment.text}</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{new Date(comment.createdAt).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <SignedIn>
        <div className="mt-8">
          <form onSubmit={handleSubmit}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              rows={3}
              disabled={isSubmitting}
            />
            <button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="mt-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        </div>
      </SignedIn>
    </div>
  );
};

export default CommentSection;
