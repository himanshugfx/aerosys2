'use client'

import { BlogPost } from '@/lib/blog-data'
import BlogCard from './blog-card'

interface BlogGridProps {
    posts: BlogPost[]
}

const BlogGrid = ({ posts }: BlogGridProps) => {
    if (posts.length === 0) {
        return (
            <div className="py-20 text-center">
                <p className="text-xl text-neutral-600">No blog posts found.</p>
            </div>
        )
    }

    return (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
            ))}
        </div>
    )
}

export default BlogGrid
