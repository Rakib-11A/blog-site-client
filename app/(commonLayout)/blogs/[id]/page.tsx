import BlogDetails from "@/components/modules/homepage/BlogDetails";
import { blogService } from "@/services/blog.service"
import { BlogPost } from "@/types";

export async function generateStaticParams() {
  const { data } = await blogService.getBlogs();
 
  
  return data?.data?.map((blog: BlogPost) => ({
    id: blog.id,
  })).splice(0, 3);
}

export default async function BlogPage({ params }: {
    params: Promise<{ id: string }>
}){
    const { id } = await params;
    const result = await blogService.getBlogById( id );

    if(result.error || !result.data){
        return <div className="text-center py-20">Blog not found!</div>
    }

    return (
        <main className="min-h-screen py-12 bg-slate-50 dark:bg-black">
            <BlogDetails blog={result.data} />
        </main>
    )
}