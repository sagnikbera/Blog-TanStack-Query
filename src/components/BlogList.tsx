import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogs";
import BlogCard from "./BlogCard";
import { Skeleton } from "./ui/skeleton";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { useState } from "react";


interface BlogListProps {
  onSelectBlog: (id: string) => void;
  selectedBlogId?: string;
}

export default function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs,
  });

  const [search, setSearch] = useState('');

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        Error loading blogs: {error.message}
      </div>
    );
  }

  const filteredBlogs = blogs?.filter(blog => 
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search blogs..." 
            className="pl-8" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredBlogs?.length === 0 && (
            <div className="text-center text-muted-foreground py-10">
                No blogs found
            </div>
        )}
        {filteredBlogs?.map((blog) => (
          <BlogCard 
            key={blog.id} 
            blog={blog} 
            onClick={() => onSelectBlog(blog.id)}
            isActive={selectedBlogId === blog.id}
          />
        ))}
      </div>
    </div>
  );
}
