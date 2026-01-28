import { type Blog } from "../api/blogs";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";

interface BlogCardProps {
  blog: Blog;
  onClick?: () => void;
  isActive?: boolean;
}

export default function BlogCard({ blog, onClick, isActive }: BlogCardProps) {
  return (
    <Card 
      className={`cursor-pointer transition-all hover:bg-accent/50 ${isActive ? 'border-blue-500 bg-blue-100 dark:bg-blue-900/30' : ''}`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex gap-2 mb-2 flex-wrap">
          {blog.category.map((cat: string) => (
            <Badge key={cat} variant="secondary" className="text-xs px-3 py-1 border-blue-500">
              {cat}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-lg leading-tight">{blog.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {blog.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="text-xs text-muted-foreground pt-0">
        {new Date(blog.date).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}
      </CardFooter>
    </Card>
  );
}
