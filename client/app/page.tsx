'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import PostCard from '../components/PostCard';
import CreatePostForm from '../components/CreatePostForm';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';

const API_URL = 'http://localhost:4000/api/posts';

interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

// Fetch Posts
const fetchPosts = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

// Create Post
const createPost = async (newPost: { title: string; content: string }) => {
  const { data } = await axios.post(API_URL, newPost);
  return data;
};

// Delete Post
const deletePost = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
};

export default function Home() {
  const queryClient = useQueryClient();

  // Queries
  const {
    data: posts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="min-h-screen bg-gray-950/90 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-4 py-20">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-400">
              <Sparkles size={14} />
              <span>Next.js 15 + Supabase</span>
            </div>
            <h1 className="mb-6 bg-linear-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-2xl md:text-7xl">
              Dev Chronicles
            </h1>
            <p className="mx-auto max-w-lg text-xl leading-relaxed text-gray-400">
              A futuristic blog platform built with the latest tech stack. Experience the speed of
              Next.js and the power of Supabase.
            </p>
          </motion.div>

          {/* Create Post Form */}
          <CreatePostForm
            onSubmit={(data) => createMutation.mutate(data)}
            isSubmitting={createMutation.isPending}
          />

          {/* Posts Feed */}
          <div className="space-y-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Recent Stories</h2>
              <div className="ml-6 h-px flex-1 bg-linear-to-r from-transparent via-gray-700 to-transparent" />
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <div className="mb-4 animate-spin">
                  <Loader2 size={32} />
                </div>
                <p>Loading your stories...</p>
              </div>
            ) : null}

            {isError ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center"
              >
                <div className="mb-4 flex justify-center text-red-400">
                  <AlertCircle size={32} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-red-200">Connection Error</h3>
                <p className="mb-4 text-red-300/80">Could not connect to the backend server.</p>
                <p className="inline-block rounded bg-black/20 p-2 font-mono text-sm text-red-400/60">
                  {(error as Error).message}
                </p>
                <div className="mt-6 text-sm text-gray-400">
                  💡 Tip: Make sure the server is running on port 4000
                </div>
              </motion.div>
            ) : null}

            <AnimatePresence mode="popLayout">
              {posts?.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl border border-dashed border-gray-800 bg-gray-900/30 py-20 text-center text-gray-500"
                >
                  <p className="text-lg">No stories yet. Be the first to write one!</p>
                </motion.div>
              ) : null}

              {posts?.map((post: Post) => (
                <PostCard key={post.id} post={post} onDelete={(id) => deleteMutation.mutate(id)} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
