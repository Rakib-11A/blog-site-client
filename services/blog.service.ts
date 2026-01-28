import { env } from "@/config/env"

interface GetBlogPosts {
    isFeatured?: boolean,
    search?: string,
}

interface ServiceOptions {
    cache?: RequestCache,
    revalidate?: number
}

export const blogService = {
    getBlogs: async function (params?: GetBlogPosts, options?: ServiceOptions) {
        try {
            const API_URL = env.API_URL;
            const url = new URL(`${API_URL}/posts`);

            if(params){
                Object.entries(params).forEach(([key, value]) => {
                    if(value !== undefined && value !== null && value !== ''){
                        url.searchParams.append(key, value);
                    }
                })
            }
            const config: RequestInit = {};
            if(options?.cache){
                config.cache = options?.cache
            }
            
            if(options?.revalidate){
                config.next = { revalidate: options?.revalidate}
            }
            // url.searchParams.append("key", "value");
            console.log("printing URL : ",url);
            const res = await fetch(url.toString());
            const data = await res.json();
            return {
                data: data,
                error: null
            }
        } catch (error) {
            console.error(error);
            return {
                data: null,
                error: {
                    message: "Something went wrong while fetching blogs" + error
                }
            }
        }
    },
    
    getBlogById: async function ( id: string ){
        try {
            const API_URL = env.API_URL;
            const url = new URL(`${API_URL}/posts/${id}`);
            const res = await fetch(url.toString());
            const data = await res.json();

            return {
                data: data,
                error: null
            }
        }catch(err){
            return {
                data: null,
                error: {
                    message: "Something went wrong"
                }
            }
        }
    }
}