import React from 'react';
import Link from 'next/link';
import { Calendar, Eye, Tag } from 'lucide-react';
import { BlogPost } from '@/types';

interface BlogCardProps {
    post: BlogPost;
}

export default function BlogCard({ post }: { post: BlogPost }) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getExcerpt = (content: string, maxLength: number = 120) => {
        if (content.length <= maxLength) return content;
        return content.slice(0, maxLength).trim() + '...';
    };

    return (
        <article className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            {/* Thumbnail Section */}
            <div className="relative h-48 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 overflow-hidden">
                {post.thumbnail ? (
                    <img
                        src={post.thumbnail}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="text-white text-6xl font-bold opacity-20">
                            {post.title.charAt(0).toUpperCase()}
                        </div>
                    </div>
                )}

                {/* Featured Badge */}
                {post.isFeatured && (
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-semibold rounded-full shadow-lg">
                            ⭐ Featured
                        </span>
                    </div>
                )}

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full shadow-lg">
                        {post.status}
                    </span>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content Section */}
            <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
                    {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {getExcerpt(post.content)}
                </p>

                {/* Tags */}
                {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full hover:bg-indigo-100 transition-colors"
                            >
                                <Tag size={12} />
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Meta Information */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                        <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {formatDate(post.createdAt)}
                        </span>
                        <span className="flex items-center gap-1">
                            <Eye size={16} />
                            {post.views}
                        </span>
                    </div>

                    {/* Read More Button */}
                    <Link 
                        href={`/blogs/${post.id}`}
                        className="text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition-colors group-hover:translate-x-1 transition-transform duration-200"
                    >
                        Read more →
                    </Link>
                </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </article>
    );
};
