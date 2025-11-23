import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User } from 'lucide-react';
import { BlogPost } from '@/types/blog';
import { cn } from '@/lib/utils';
import { generateExcerpt } from '@/lib/contentParser';


interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

export default function BlogCard({ post, className }:any) {
 
  if (!post) {
    return (
      <article className={cn(
        "bg-white rounded-lg shadow-md overflow-hidden",
        className
      )}>
        <div className="p-6 text-center">
          <p className="text-gray-500">Post data unavailable</p>
        </div>
      </article>
    );
  }

  const a =  post;
  const title = a.title || 'Untitled Post';
  const slug = a.slug || `post-${post.id}`;
  const excerpt = a.excerpt || generateExcerpt(a.content);
  const publishedAt = a.publishedAt || a.createdAt || new Date().toISOString();
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const rawImageUrl = a.featuredImage?.url || '';
  
 
  const imageAlt = a.featuredImage?.data?.attributes?.alternativeText || title;
  console.log("post->",a)
  const authorName = a.tags[0].name || a.author?.data?.attributes?.username || 'Unknown Author';
  const categories = a.categories?.data || [];
  const tags = a.tags?.data || [];

  return (
    <article className={cn(
      "bg-neutral-600 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 shadow-blue-400",
      className
    )}>
     
      <Link href={`/blog/${slug}`}>
        <div className="relative h-48 w-full bg-gray-200">
          {rawImageUrl ? (
            <Image
              src={`${STRAPI_URL}${rawImageUrl}`}
              alt={imageAlt}
              loading="eager" 
              priority 
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-gray-300 to-gray-400">
              <span className="text-gray-600 font-medium">No Image</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-6">
       
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {categories.slice(0, 2).map((category:any) => (
              <span
                key={category.id}
                className="px-2 py-1 bg-blue-100 text-white text-xs rounded-full"
              >
                {category.attributes?.name || 'Uncategorized'}
              </span>
            ))}
            {categories.length > 2 && (
              <span className="px-2 py-1 bg-blue-100 text-white  text-xs rounded-full">
                +{categories.length - 2}
              </span>
            )}
          </div>
        )}


        <Link href={`/blog/${slug}`}>
          <h2 className="text-xl font-bold text-white  mb-2 hover:text-blue-600 transition-colors line-clamp-2">
            {title}
          </h2>
        </Link>

     
        {excerpt && (
          <p className="text-white  mb-4 line-clamp-3">
            {excerpt}
          </p>
        )}


        <div className="flex items-center justify-between text-sm text-white ">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              <time dateTime={publishedAt}>
                {new Date(publishedAt).toLocaleDateString()}
              </time>
            </div>
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              <span>{authorName}</span>
            </div>
          </div>
        </div>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag:any) => (
              <span
                key={tag.id}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
              >
                #{tag.attributes?.name || 'tag'}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                +{tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}