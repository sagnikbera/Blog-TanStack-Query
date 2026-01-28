import { useNavigate, useMatch } from 'react-router-dom';
import BlogList from './BlogList';
import BlogDetail from './BlogDetail';

export default function Home() {
  const match = useMatch("/blogs/:id");
  const blogId = match?.params.id;
  const navigate = useNavigate();

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* liist */}
      <div className={`
        ${blogId ? 'hidden md:flex' : 'flex'} 
        w-full md:w-1/3 lg:w-1/4 border-r flex-col
      `}>
        <BlogList 
          onSelectBlog={(id) => navigate(`/blogs/${id}`)} 
          selectedBlogId={blogId}
        />
      </div>

      {/* details */}
      <div className={`
        ${!blogId ? 'hidden md:flex' : 'flex'} 
        flex-1 flex-col bg-background
      `}>
        <BlogDetail id={blogId} />
      </div>
    </div>
  );
}
