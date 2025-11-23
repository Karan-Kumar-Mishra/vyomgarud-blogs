import { fetchBlogPosts } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import { BlogPost } from '@/types/blog';
import { AuroraBackground } from '@/components/ui/aurora-background'

export default async function Home() {
  const postsData = await fetchBlogPosts(1, 6);
  const featuredPosts = postsData.data.slice(0, 2);
  const recentPosts = postsData.data.slice(2);

  return (
    <AuroraBackground>
      <div className="min-h-screen bg-black">
        {/* Hero Section */}
        <section className="relative py-20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                Welcome to Our Blog
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
                Discover amazing articles, tutorials, and insights on various topics.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 text-center md:text-left">
              Featured Posts
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16">
              {featuredPosts.map((post: BlogPost) => 
                <BlogCard key={post.id} post={post} className="h-full" />
              )}
            </div>

            {/* Recent Posts */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 text-center md:text-left">
              Recent Posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {recentPosts.map((post: BlogPost) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </AuroraBackground>
  );
}