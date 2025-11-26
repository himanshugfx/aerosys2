'use client'

import { motion } from 'framer-motion'
import { BlogPost } from '@/lib/blog-data'
import { FiCalendar, FiClock, FiTag } from 'react-icons/fi'

interface BlogHeaderProps {
    post: BlogPost
}

const BlogHeader = ({ post }: BlogHeaderProps) => {
    return (
        <div className="relative h-[70vh] min-h-[600px] max-h-[800px] overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${post.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/40" />

            {/* Content */}
            <div className="relative z-10 flex h-full items-end">
                <div className="mx-auto w-full max-w-5xl px-6 pb-16 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Category Badge */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mb-6"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg">
                                <FiTag />
                                {post.category}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl"
                        >
                            {post.title}
                        </motion.h1>

                        {/* Meta Information */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mb-8 flex flex-wrap items-center gap-6 text-neutral-300"
                        >
                            <div className="flex items-center gap-2">
                                <FiCalendar className="text-primary" />
                                <span>
                                    {new Date(post.date).toLocaleDateString('en-US', {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric',
                                    })}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FiClock className="text-primary" />
                                <span>{post.readTime}</span>
                            </div>
                        </motion.div>

                        {/* Author */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="flex items-center gap-4"
                        >
                            <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="h-16 w-16 rounded-full border-4 border-white/20 object-cover shadow-xl"
                            />
                            <div>
                                <p className="text-lg font-semibold text-white">{post.author.name}</p>
                                <p className="text-neutral-300">{post.author.role}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default BlogHeader
