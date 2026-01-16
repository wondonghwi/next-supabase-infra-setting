'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, X } from 'lucide-react';

interface CreatePostFormProps {
  onSubmit: (data: { title: string; content: string }) => void;
  isSubmitting: boolean;
}

export default function CreatePostForm({ onSubmit, isSubmitting }: CreatePostFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onSubmit({ title, content });
    setTitle('');
    setContent('');
    setIsOpen(false);
  };

  return (
    <div className="mb-12">
      {!isOpen ? (
        <motion.button
          layoutId="create-button"
          onClick={() => setIsOpen(true)}
          className="group flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-700 bg-gray-900/30 py-4 text-gray-400 transition-all hover:border-indigo-500/50 hover:bg-gray-800/50 hover:text-indigo-400"
        >
          <div className="rounded-md bg-gray-800 p-1 transition-colors group-hover:bg-indigo-500/20">
            <Plus size={20} />
          </div>
          <span className="font-medium">Write a new story...</span>
        </motion.button>
      ) : (
        <motion.form
          layoutId="create-button"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-indigo-500/20 bg-gray-900/80 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <span className="h-6 w-1 rounded-full bg-linear-to-b from-indigo-400 to-purple-400" />
              New Post
            </h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Give it a catchy title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-lg font-medium text-white transition-all placeholder:text-gray-600 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/50 focus:outline-none"
                autoFocus
              />
            </div>
            <div>
              <textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-gray-300 transition-all placeholder:text-gray-600 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/50 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !title || !content}
              className="flex transform items-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-2.5 font-medium text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-purple-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  Publish <Send size={16} />
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </div>
  );
}
