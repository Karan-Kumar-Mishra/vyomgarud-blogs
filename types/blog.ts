export type StrapiContent =
  | string
  | Array<{
    type: string;
    children?: Array<{ text: string }>;
  }>;

export interface BlogPost {
  id: number;
  documentId?: string;
  title: string;
  content: StrapiContent;
  excerpt?: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  featuredImage?: {
    data?: {
      id?: number;
      attributes?: {
        url: string;
        name?: string;
        alternativeText?: string;
        caption?: string;
        width?: number;
        height?: number;
        formats?: {
          large?: { url: string };
          medium?: { url: string };
          small?: { url: string };
          thumbnail: { url: string };
        };
      };
    };
    categories?: {
      data?: Array<{
        id: number;
        attributes?: {
          name: string;
          slug: string;
          description?: string;
        };
      }>;
    };
    tags?: {
      data?: Array<{
        id: number;
        attributes?: {
          name: string;
          slug: string;
        };
      }>;
    };
    author?: {
      data?: {
        id?: number;
        attributes?: {
          username?: string;
          email?: string;
          name?: string;
        };
      };
    };
  };
}