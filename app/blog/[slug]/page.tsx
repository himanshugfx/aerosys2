import { notFound } from 'next/navigation'
import BlogHeader from './components/blog-header'
import BlogContent from './components/blog-content'
import RelatedPosts from './components/related-posts'
import { getPostBySlug, getRelatedPosts, getAllPosts } from '@/lib/blog-data'
import Link from 'next/link'
import { FiArrowLeft } from 'react-icons/fi'

interface BlogPostPageProps {
    params: {
        slug: string
    }
}

// Generate static params for all blog posts
export async function generateStaticParams() {
    const posts = getAllPosts()
    return posts.map((post) => ({
        slug: post.slug,
    }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps) {
    const post = getPostBySlug(params.slug)

    if (!post) {
        return {
            title: 'Post Not Found | Aerosys Aviation',
        }
    }

    return {
        title: `${post.title} | Aerosys Blog`,
        description: post.excerpt,
    }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
    const post = getPostBySlug(params.slug)

    if (!post) {
        notFound()
    }

    const relatedPosts = getRelatedPosts(post.slug, post.category)

    return (
        <>
            <BlogHeader post={post} />

            {/* Back to Blog Link */}
            <div className="bg-white py-8">
                <div className="mx-auto max-w-4xl px-6 lg:px-12">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/80"
                    >
                        <FiArrowLeft />
                        <span className="font-medium">Back to Blog</span>
                    </Link>
                </div>
            </div>

            <BlogContent post={post} />
            <RelatedPosts posts={relatedPosts} />
        </>
    )
}
