import { fetchCategories, fetchBlogPosts } from '@/lib/api';
import Link from 'next/link';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { AuroraBackground } from '@/components/ui/aurora-background'
export default async function CategoriesPage() {
  const categoriesData = await fetchCategories();
  console.log("fetch categories data",categoriesData)
  const categories = categoriesData.data || [];

 
  const categoriesWithPosts = await Promise.all(
    categories.map(async (category: any) => {
      const postsData = await fetchBlogPosts(1, 3); 
      return {
        ...category,
        recentPosts: postsData.data?.slice(0, 3) || [] 
      };
    })
  );

  return (
    <AuroraBackground>

    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Blog Categories</h1>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Explore our blog posts organized by categories
          </p>
        </div>

       
        {categoriesWithPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoriesWithPosts.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
            
                  <div className="flex items-center mb-4">
                    <FolderOpen className="w-6 h-6 text-white mr-3" />
                    <h2 className="text-xl font-bold text-white">
                      {category.attributes?.name}
                    </h2>
                  </div>

                  {category.attributes?.description && (
                    <p className="text-white mb-4">
                      {category.attributes.description}
                    </p>
                  )}

               
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">
                      Recent Posts:
                    </h3>
                    <ul className="space-y-2">
                      {category.recentPosts.map((post: any) => (
                        <li key={post.id}>
                          <Link
                            href={`/blog/${post.attributes?.slug}`}
                            className="text-blue-600 hover:text-blue-800 text-sm line-clamp-1"
                          >
                            {post.attributes?.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                 
                  <Link
                    href={`/categories/${category.attributes?.slug}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                    View all posts
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FolderOpen className="w-16 h-16 text-white mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              No Categories Found
            </h3>
            <p className="text-white">
              Categories will appear here once they are created in Strapi.
            </p>
          </div>
        )}
      </div>
    </div>
        </AuroraBackground>
  );
}