import React from 'react';
import { Calendar, User, Eye, MessageCircle, Tag } from 'lucide-react';
import Link from 'next/link';

// TypeScript Interface based on your data structure
interface BlogData {
  id: string;
  title: string;
  content: string;
  thumbnail: string | null;
  isFeatured: boolean;
  status: string;
  tags: string[];
  views: number;
  authorId: string;
  createdAt: string;
  _count: {
    comments: number;
  };
}

const BlogDetails = ({ blog }: { blog: BlogData }) => {
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      {/* Featured Badge */}
      {blog.isFeatured && (
        <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Featured Post
        </span>
      )}

      {/* Title */}
      <h1 className="text-4xl font-bold mt-4 text-slate-800 dark:text-slate-100">
        {blog.title}
      </h1>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2">
          <User size={16} />
          <span>Author ID: {blog.authorId.substring(0, 8)}...</span>
        </div>
        <div className="flex items-center gap-2">
          <Eye size={16} />
          <span>{blog.views} views</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle size={16} />
          <span>{blog._count.comments} comments</span>
        </div>
      </div>

      {/* Thumbnail (If exists) */}
      {blog.thumbnail ? (
        <img 
          src={blog.thumbnail} 
          alt={blog.title} 
          className="w-full h-64 object-cover rounded-lg mt-8"
        />
      ) : (
        <div className="w-full h-4 bg-transparent mt-4" /> 
      )}

      {/* Content */}
      <div className="mt-8 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
        <p>{blog.content}</p>
      </div>

      {/* Tags */}
      <div className="mt-10 flex items-center gap-3">
        <Tag size={18} className="text-blue-500" />
        <div className="flex gap-2">
          {blog.tags.map((tag) => (
            <span 
              key={tag} 
              className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-md text-sm font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <p className='py-4'>
        <Link href="/" className='bg-gray-800 p-2 rounded text-blue-500'> Back to Home</Link>
      </p>
    </div>
  );
};

export default BlogDetails;