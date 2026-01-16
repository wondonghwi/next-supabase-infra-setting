import { memo } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Calendar, Clock } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

const PostCard = memo(function PostCard({ post, onDelete }: PostCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gray-900/50 p-6 shadow-xl backdrop-blur-sm transition-all hover:border-indigo-500/20 hover:shadow-indigo-500/10"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <h3 className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-xl font-bold text-transparent transition-all duration-300 group-hover:from-indigo-200 group-hover:to-purple-200">
            {post.title}
          </h3>
          <button
            onClick={() => onDelete(post.id)}
            className="-mt-2 -mr-2 rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <p className="mt-4 line-clamp-3 leading-relaxed text-gray-400">{post.content}</p>

        <div className="mt-6 flex items-center gap-4 text-xs font-medium text-gray-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-indigo-400" />
            <span>{new Date(post.created_at).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-purple-400" />
            <span>{new Date(post.created_at).toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default PostCard;
