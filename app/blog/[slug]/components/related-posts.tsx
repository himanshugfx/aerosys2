'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BlogPost } from '@/lib/blog-data'
import { FiArrowRight } from 'react-icons/fi'

interface RelatedPostsProps {
    posts: BlogPost[]
}

const RelatedPosts = ({ posts }: RelatedPostsProps) => {
    if (posts.length === 0) {
        return null
    }

    return (
        <section className="bg-neutral-50 py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-12 text-3xl font-bold text-neutral-950 md:text-4xl">
                        Related Articles
                    </h2>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post, index) => (
                            <motion.article
                                key={post.slug}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-2xl border-2 border-neutral-200 bg-white shadow-lg transition-all duration-300 hover:border-primary hover:shadow-2xl"
                            >
                                <Link href={`/blog/${post.slug}`}>
                                    {/* Image */}
                                    <div className="relative h-48 overflow-hidden bg-neutral-100">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                                            {post.category}
                                        </span>
                                        <h3 className="mb-2 text-xl font-bold text-neutral-950 transition-colors group-hover:text-primary line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="mb-4 text-neutral-700 line-clamp-2">{post.excerpt}</p>

                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-neutral-600">{post.readTime}</span>
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                                                <FiArrowRight />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default RelatedPosts
