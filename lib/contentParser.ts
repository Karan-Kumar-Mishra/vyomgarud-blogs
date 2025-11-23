import { StrapiContent } from '@/types/blog';

export function parseStrapiContent(content: StrapiContent): string {
  if (typeof content === 'string') {
    return content;
  }
  
  if (Array.isArray(content)) {
    return content
      .map(block => {
        if (block.type === 'paragraph') {
          return (block.children || []).map(child => child.text).join('') || '';
        }
        return '';
      })
      .join('\n');
  }
  
  return '';
}

export function generateExcerpt(content: StrapiContent, length: number = 150): string {
  const parsedContent = parseStrapiContent(content);
  return parsedContent.length > length 
    ? parsedContent.substring(0, length) + '...' 
    : parsedContent;
}