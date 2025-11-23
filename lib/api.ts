const API_BASE_URL = process.env.STRAPI_API_URL || 'http://127.0.0.1:1337/api';

async function handleResponse(response: Response) {
 
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error response:', errorText);
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}


async function strapiFetch(endpoint: string) {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('Fetching:', url);
    
    const response = await fetch(url, {
     next: { revalidate: 3600 } ,
      headers: {
        'Accept': 'application/json',
      },
    });
    
    return await handleResponse(response);
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
}

export async function fetchBlogPosts(page: number = 1, pageSize: number = 10) {
  const qp = `pagination[page]=${page}&pagination[pageSize]=${pageSize}`;
  const paths = [
    `/blog-posts?populate=*&sort=publishedAt:desc&${qp}`,
    `/blog-posts?sort=publishedAt:desc&${qp}`,
    `/posts?populate=*&sort=publishedAt:desc&${qp}`,
    `/blogs?populate=*&sort=publishedAt:desc&${qp}`,
  ];
  for (const p of paths) {
    try {
      const data = await strapiFetch(p);
      return data;
    } catch (e) {
      console.error('Fetch failed for', p, e);
    }
  }
  return { data: [], meta: { pagination: { page, pageSize, pageCount: 0, total: 0 } } };
}

export async function fetchBlogPostBySlug(slug: string) {
  const paths = [
    `/blog-posts?filters[slug][$eq]=${slug}&populate=*`,
    `/posts?filters[slug][$eq]=${slug}&populate=*`,
    `/blogs?filters[slug][$eq]=${slug}&populate=*`,
  ];
  for (const p of paths) {
    try {
      const data = await strapiFetch(p);
      return data.data?.[0] || null;
    } catch (e) {
      console.error('Fetch slug failed for', p, e);
    }
  }
  return null;
}

export async function fetchCategories() {
  try {
    const data = await strapiFetch('/categories');
    return data;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    return { data: [] };
  }
}

export async function fetchPostsByCategory(categorySlug: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/blog-posts?filters[categories][slug][$eq]=${categorySlug}&populate=*&sort=publishedAt:desc`
    
    ,{
      next: { revalidate: 3600 } 
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();

    return data;
  } catch (error) {
    console.error('Failed to fetch posts by category:', error);
    return { data: [] };
  }
}