import { fetchBlogPosts } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import { BlogPost } from '@/types/blog';
import { AuroraBackground } from '@/components/ui/aurora-background'
interface BlogPageProps {
  searchParams: {
    page?: string;
  };
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const page = parseInt(searchParams.page || '1');
  const postsData = await fetchBlogPosts(page, 9);
  const posts: BlogPost[] = postsData.data;

  return (
    <AuroraBackground>

      <div className="min-h-screen bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Our Blog</h1>
            <p className="text-xl text-white max-w-2xl mx-auto">
              Explore our latest articles and insights on various topics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>


          <div className="flex justify-center items-center space-x-4">
            {page > 1 && (
              <a
                href={`/blog?page=${page - 1}`}
                className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Previous
              </a>
            )}
            {postsData.meta.pagination.pageCount > page && (
              <a
                href={`/blog?page=${page + 1}`}
                className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Next
              </a>
            )}
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}