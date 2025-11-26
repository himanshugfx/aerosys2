import Hero from './components/hero'
import BlogGrid from './components/blog-grid'
import { getAllPosts } from '@/lib/blog-data'

export const metadata = {
    title: 'Blog | Aerosys Aviation',
    description:
        'Insights, innovations, and industry expertise from the world of UAV technology and drone solutions',
}

export default function BlogPage() {
    const posts = getAllPosts()

    return (
        <>
            <Hero />
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-12">
                    <BlogGrid posts={posts} />
                </div>
            </section>
        </>
    )
}
