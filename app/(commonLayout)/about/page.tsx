//  export const dynamic = 'force-dynamic';
"use client";

import { getBlogs } from "@/app/actions/blog.action";
import { useEffect, useState } from "react";

 
 export default function About(){
  //* For simulating load time
  // await new Promise((resolve) => setTimeout(resolve, 500));
  // throw new Error("Something went wrong");

  const [data, setData] = useState();
  const [error, setError] = useState<{message: string} | null>(null);
  console.log(data);

  useEffect(()=> {
    (async () => {
      const { data, error } = await getBlogs();
      setData(data);
      setError(error);
    }) ()
  }, []);
  return (
    <div className="flex min-h-screen items-center justify-center">
     <h1 className="font-bold text-3xl">About Page</h1>
    </div>
  );
}
