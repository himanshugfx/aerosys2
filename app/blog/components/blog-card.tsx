'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BlogPost } from '@/lib/blog-data'
import { FiArrowRight, FiClock, FiCalendar } from 'react-icons/fi'

interface BlogCardProps {
    post: BlogPost
    index: number
}

const BlogCard = ({ post, index }: BlogCardProps) => {
    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-neutral-200 bg-white shadow-lg transition-all duration-300 hover:border-primary hover:shadow-2xl"
        >
            <Link href={`/blog/${post.slug}`} className="block">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-neutral-100">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Category Badge */}
                    <div className="absolute left-4 top-4">
                        <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                            {post.category}
                        </span>
                    </div>

                    {/* Featured Badge */}
                    {post.featured && (
                        <div className="absolute right-4 top-4">
                            <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                                Featured
                            </span>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                    {/* Meta Information */}
                    <div className="mb-3 flex items-center gap-4 text-sm text-neutral-600">
                        <div className="flex items-center gap-1.5">
                            <FiCalendar className="text-primary" />
                            <span>{new Date(post.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                            })}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <FiClock className="text-primary" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>

                    {/* Title */}
                    <h2 className="mb-3 text-2xl font-bold text-neutral-950 transition-colors group-hover:text-primary">
                        {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="mb-4 flex-1 text-neutral-700 line-clamp-3">{post.excerpt}</p>

                    {/* Author */}
                    <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
                        <div className="flex items-center gap-3">
                            <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="h-10 w-10 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold text-neutral-950">{post.author.name}</p>
                                <p className="text-sm text-neutral-600">{post.author.role}</p>
                            </div>
                        </div>

                        {/* Read More Arrow */}
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                            <FiArrowRight className="text-xl" />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.article>
    )
}

export default BlogCard
