 export const dynamic = 'force-dynamic';
 
 export default async function About(){
  await new Promise((resolve) => setTimeout(resolve, 500));
  // throw new Error("Something went wrong");
  return (
    <div className="flex min-h-screen items-center justify-center">
     <h1 className="font-bold text-3xl">About Page</h1>
    </div>
  );
}
