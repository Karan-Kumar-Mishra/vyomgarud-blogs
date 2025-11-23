import { fetchPostsByCategory, fetchCategories } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { notFound } from 'next/navigation';

interface CategoryPostsPageProps {
  params: {
    slug: string;
  };
}

export default async function CategoryPostsPage({ params }: CategoryPostsPageProps) {
  const postsData = await fetchPostsByCategory(params.slug);
  const categoriesData = await fetchCategories();
  
  const posts = postsData.data || [];
  const categories = categoriesData.data || [];
  
 
  const currentCategory = categories.find(
    (cat: any) => cat.attributes?.slug === params.slug
  );

  if (!currentCategory) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     
        <Link
          href="/categories"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Categories
        </Link>

       
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-8">
          <div className="flex items-center mb-4">
            <FolderOpen className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">
              {currentCategory.attributes?.name}
            </h1>
          </div>
          
          {currentCategory.attributes?.description && (
            <p className="text-gray-600 text-lg max-w-3xl">
              {currentCategory.attributes.description}
            </p>
          )}
          
          <div className="mt-4 text-sm text-gray-500">
            {posts.length} post{posts.length !== 1 ? 's' : ''} in this category
          </div>
        </div>

       
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Posts Found
            </h3>
            <p className="text-gray-600 mb-4">
              There are no posts in this category yet.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-600 hover:text-blue-800"
            >
              Browse all posts
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}