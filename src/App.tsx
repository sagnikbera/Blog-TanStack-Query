import React, { useState } from 'react';
import { Routes, Route, useNavigate, useMatch } from 'react-router-dom';
import Home from './components/Home';
import BlogList from './components/BlogList';
import CreateBlogForm from './components/CreateBlogForm';
import { Button } from './components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetHeader } from './components/ui/sheet';
import { PlusCircle, Menu } from 'lucide-react';

const App = () => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const navigate = useNavigate();
  const match = useMatch("/blogs/:id");
  const blogId = match?.params.id;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background text-foreground">
      {/* header */}
      <header className="h-16 border-b flex items-center justify-between px-4 md:px-8 bg-card shrink-0">
        <div className="flex items-center gap-2">
           {/* mobile hamburger */}
           <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
             <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="md:hidden -ml-2">
                 <Menu className="h-5 w-5" />
                 <span className="sr-only">Toggle menu</span>
               </Button>
             </SheetTrigger>
             <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0 bg-white text-zinc-950">
               <SheetHeader className="p-4 border-b">
                 <SheetTitle>Blog Monks</SheetTitle>
                 <SheetDescription>Browse all blogs</SheetDescription>
               </SheetHeader>
               <div className="h-full pb-16"> 
                  <BlogList 
                    onSelectBlog={(id: string) => {
                      navigate(`/blogs/${id}`);
                      setIsSheetOpen(false);
                    }} 
                    selectedBlogId={blogId}
                  />
               </div>
             </SheetContent>
           </Sheet>
           
           <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold hidden md:flex">
             B
           </div>
           <h1 className="text-xl font-bold tracking-tight">Blog Monks</h1>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-white hover:text-black">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Blog
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-white text-zinc-950">
            <DialogHeader>
              <DialogTitle>Create New Blog</DialogTitle>
              <DialogDescription>
                Share your thoughts with the world. Fill out the details below.
              </DialogDescription>
            </DialogHeader>
            <CreateBlogForm onSuccess={() => setIsCreateOpen(false)} />
          </DialogContent>
        </Dialog>
      </header>

      {/* main */}
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs/:id" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default App