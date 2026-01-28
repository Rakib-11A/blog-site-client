import BlogCard from "@/components/modules/homepage/BlogCard";
import { blogService } from "@/services/blog.service";
import { BlogPost } from "@/types";

export default async function Home() {
  const { data } = await blogService.getBlogs({
    // isFeatured: true,
    search: ""
  }, {
    // cache: "no-store",
    revalidate: 10,
  });
  console.log("Blogs : ", data);

  return (
    <div className="grid grid-cols-3 gap-5 max-w-7xl mx-auto ">
      {
        data?.data?.map((post: BlogPost) => (
           <BlogCard key={post.id} post={post} />
        ))
      }
    </div>
  );
}
