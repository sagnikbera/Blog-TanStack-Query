import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog, type CreateBlogData } from "../api/blogs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { DialogFooter } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { X } from "lucide-react";

interface CreateBlogFormProps {
  onSuccess: () => void;
}

export default function CreateBlogForm({ onSuccess }: CreateBlogFormProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<Omit<CreateBlogData, 'category' | 'date'>>({
    title: '',
    description: '',
    coverImage: '',
    content: '',
  });
  const [categoryInput, setCategoryInput] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      ...formData,
      category: categories,
      date: new Date().toISOString(),
    });
  };

  const addCategory = () => {
    if (categoryInput.trim() && !categories.includes(categoryInput.trim())) {
      setCategories([...categories, categoryInput.trim()]);
      setCategoryInput('');
    }
  };

  const removeCategory = (cat: string) => {
    setCategories(categories.filter(c => c !== cat));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input 
          id="title" 
          required
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          placeholder="Enter blog title"
        />
      </div>

      <div className="space-y-2">
         <Label>Categories</Label>
         <div className="flex gap-2">
             <Input 
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                placeholder="Add a category"
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        addCategory();
                    }
                }}
             />
             <Button type="button" onClick={addCategory} variant="secondary">Add</Button>
         </div>
         <div className="flex flex-wrap gap-2 mt-2">
             {categories.map((cat) => (
                 <Badge key={cat} variant="outline" className="gap-1 pr-1">
                     {cat} 
                     <span 
                        className="cursor-pointer hover:bg-muted rounded-full p-0.5"
                        onClick={() => removeCategory(cat)}
                     >
                         <X className="h-3 w-3" />
                     </span>
                 </Badge>
             ))}
         </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Short Description</Label>
        <Input 
          id="description" 
          required
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          placeholder="Brief summary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="coverImage">Cover Image URL</Label>
        <Input 
          id="coverImage" 
          required
          type="url"
          value={formData.coverImage}
          onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea 
          id="content" 
          required
          className="min-h-[200px]"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          placeholder="Write your blog content here..."
        />
      </div>

      <DialogFooter>
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating...' : 'Create Blog'}
        </Button>
      </DialogFooter>
      {mutation.error && (
        <p className="text-sm text-red-500">{mutation.error.message}</p>
      )}
    </form>
  );
}
