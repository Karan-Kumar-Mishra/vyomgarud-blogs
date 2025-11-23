import { fetchBlogPostBySlug } from '@/lib/api';
import Image from 'next/image';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export default async function BlogPostPage({ params }: BlogPostPageProps) {

  const { slug } = await params;


  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const attributes = post;
  const rawImageUrl = attributes.featuredImage?.url || '';
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://127.0.0.1:1337';
  const imageUrl = rawImageUrl.startsWith('http') ? rawImageUrl : `${STRAPI_URL}${rawImageUrl}`;
  const authorName = attributes.author?.name || 'Unknown Author';
  console.log("attributes->> ",attributes)

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <Link
          href="/blog"
          className="inline-flex items-center text-white hover:text-blue-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>

       
        {imageUrl ? (
          <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
            <Image
              src={imageUrl}
              alt={attributes.featuredImage?.data?.attributes?.alternativeText || attributes.title}
              fill
              className="object-cover"
              loading="eager"
              priority
            />
          </div>
        ) : (
          <div className="relative h-48 w-full mb-8 rounded-lg overflow-hidden bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
            <span className="text-gray-600 font-medium text-lg">No Image</span>
          </div>
        )}

     
        <header className="mb-8">
         
          {attributes.categories?.data && attributes.categories.data.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {attributes.categories.data.map((category:any) => (
                <span
                  key={category.id}
                  className="px-3 py-1 bg-blue-100 text-white text-sm rounded-full"
                >
                  {category.attributes.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-4xl font-bold text-white mb-4">
            {attributes.title}
          </h1>

          <div className="flex items-center space-x-6 text-white">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <time dateTime={attributes.publishedAt}>
                {new Date(attributes.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center">

              <User className="w-5 h-5 mr-2" />
              <span>{authorName}</span>
            </div>
          </div>
        </header>

     
        {attributes.tags?.data && attributes.tags.data.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {attributes.tags.data.map((tag:any) => (
              <span
                key={tag.id}
                className="px-3 py-1 bg-gray-200 text-white text-sm rounded-full"
              >
                #{tag.attributes.name}
              </span>
            ))}
          </div>
        )}

    
        <article className="prose prose-lg max-w-none">
          {attributes.content?.map((data:any, index:any) => (
            <div key={index} className="text-gray-700 leading-relaxed">
              {data.children?.map((data2:any, childIndex:any) => (
                <div
                  key={childIndex}
                  dangerouslySetInnerHTML={{ __html: data2.text || '' }}
                />
              ))}
            </div>
          ))}

        </article>
      </div>
    </div>
  );
}