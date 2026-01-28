const API_URL = 'http://localhost:3001';

export type Blog = {
  id: string; // JSON server usually uses strings for IDs, but sample showed number. Adapting to string for safety.
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
  authorId?: number; // Optional based on sample
}

export type CreateBlogData = Omit<Blog, 'id'>;

export async function getBlogs(): Promise<Blog[]> {
  const res = await fetch(`${API_URL}/blogs`);
  if (!res.ok) throw new Error('Failed to fetch blogs');
  return res.json();
}

export async function getBlogById(id: string): Promise<Blog> {
  const res = await fetch(`${API_URL}/blogs/${id}`);
  if (!res.ok) throw new Error('Failed to fetch blog');
  return res.json();
}

export async function createBlog(data: CreateBlogData): Promise<Blog> {
  const res = await fetch(`${API_URL}/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
      date: new Date().toISOString(), // Ensure date is set if not provided
    }),
  });
  if (!res.ok) throw new Error('Failed to create blog');
  return res.json();
}
