import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";
import { Skeleton } from "./ui/skeleton";
import { Badge } from "./ui/badge";
import { Calendar, User } from "lucide-react";

interface BlogDetailProps {
  id?: string;
}

export default function BlogDetail({ id }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => getBlogById(id!),
    enabled: !!id,
  });

  if (!id) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        Select a blog to view details
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4 p-8 max-w-3xl mx-auto">
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-10 w-3/4" />
        <div className="flex gap-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-red-500">
        Error loading blog: {error.message}
      </div>
    );
  }

  if (!blog) return null;

  return (
    <div className="h-full overflow-y-auto p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {blog.coverImage && (
          <img 
            src={blog.coverImage} 
            alt={blog.title} 
            className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
          />
        )}
        
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.category.map((cat) => (
              <Badge key={cat} variant="secondary" className="px-3 py-1 border-blue-500">
                {cat}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {blog.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b">
            <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(blog.date).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>By Author</span> 
            </div>
          </div>

          <div className="prose prose-stone dark:prose-invert max-w-none whitespace-pre-wrap">
            {blog.content}
          </div>
        </div>
      </div>
    </div>
  );
}
