
import type { User, Post, Comment } from '../types';

// --- MOCK DATA ---
const users: User[] = [
  { id: 'user_1', name: 'Alice', avatarUrl: 'https://picsum.photos/seed/alice/100/100' },
  { id: 'user_2', name: 'Bob', avatarUrl: 'https://picsum.photos/seed/bob/100/100' },
  { id: 'user_2fA9mJd8fGk3lPqR7sT9uVwXyZ', name: 'Jane Doe', avatarUrl: 'https://picsum.photos/seed/janedoe/100/100' },
];

let posts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with React 18',
    content: `
# Welcome to React 18

React 18 introduced some fantastic new features, including Automatic Batching, Transitions, and a new Suspense on the server. This post will walk you through the key changes.

## Automatic Batching

Previously, React only batched state updates inside event handlers. Now, updates inside of promises, setTimeout, native event handlers, or any other event are batched automatically.

\`\`\`jsx
// Before: two re-renders
setTimeout(() => {
  setCount(c => c + 1);
  setFlag(f => !f);
}, 1000);

// After: only one re-render
// This is now the default behavior!
\`\`\`

## Transitions

Transitions are a new concept in React to distinguish between urgent and non-urgent updates. This allows React to keep the UI responsive even during heavy rendering tasks.

You can use the \`startTransition\` API to mark an update as non-urgent.
`,
    author: users[0],
    createdAt: '2023-10-26T10:00:00Z',
  },
  {
    id: '2',
    title: 'A Deep Dive into Tailwind CSS',
    content: `
# Mastering Tailwind CSS

Tailwind CSS is a utility-first CSS framework that allows for rapid UI development without ever leaving your HTML.

## Core Concepts

- **Utility-First:** Instead of pre-built components, you get low-level utility classes.
- **Responsive Design:** Use variants like \`md:\` and \`lg:\` to build adaptive designs.
- **Just-in-Time Compiler:** The JIT engine generates your CSS on-demand, leading to tiny production builds.

### Example: A Simple Card

\`\`\`html
<div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
  <div class="shrink-0">
    <img class="h-12 w-12" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-slate-500">You have a new message!</p>
  </div>
</div>
\`\`\`
`,
    author: users[1],
    createdAt: '2023-10-25T14:30:00Z',
  },
];

let comments: Comment[] = [
  { id: 'c1', postId: '1', author: users[1], text: 'Great overview! Automatic batching is a game-changer.', createdAt: '2023-10-26T11:00:00Z' },
  { id: 'c2', postId: '1', author: users[0], text: 'Thanks! Glad you found it helpful.', createdAt: '2023-10-26T11:05:00Z' },
  { id: 'c3', postId: '2', author: users[0], text: 'I love Tailwind! The JIT compiler is incredibly fast.', createdAt: '2023-10-25T15:00:00Z' },
];

// --- MOCK API FUNCTIONS ---

const simulateDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(data), 500));

export const getPosts = async (): Promise<Post[]> => {
  return simulateDelay([...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
};

export const getPostById = async (id: string): Promise<Post | undefined> => {
  return simulateDelay(posts.find(p => p.id === id));
};

export const searchPosts = async (query: string): Promise<Post[]> => {
    if (!query) return getPosts();
    const lowercasedQuery = query.toLowerCase();
    const results = posts.filter(
      p =>
        p.title.toLowerCase().includes(lowercasedQuery) ||
        p.content.toLowerCase().includes(lowercasedQuery)
    );
    return simulateDelay(results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
};

export const createPost = async (title: string, content: string, author: User): Promise<Post> => {
  const newPost: Post = {
    id: String(posts.length + 1),
    title,
    content,
    author,
    createdAt: new Date().toISOString(),
  };
  posts = [newPost, ...posts];
  return simulateDelay(newPost);
};

export const getCommentsByPostId = async (postId: string): Promise<Comment[]> => {
  const postComments = comments.filter(c => c.postId === postId);
  return simulateDelay(postComments.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()));
};

export const createComment = async (postId: string, text: string, author: User): Promise<Comment> => {
  const newComment: Comment = {
    id: `c${comments.length + 1}`,
    postId,
    text,
    author,
    createdAt: new Date().toISOString(),
  };
  comments.push(newComment);
  return simulateDelay(newComment);
};
