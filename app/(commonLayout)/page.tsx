import { Button } from "@/components/ui/button";
import { userService } from "@/services/user.service";

export default async function Home() {
  const { data } = await userService.getSession();
  console.log("Sesion printing from home page : ", data )
  return (
    <div className="flex min-h-screen items-center justify-center">
     <div className="text-center">
      <h1 className="font-bold text-3xl">Home Page</h1>
      <Button variant={"outline"}>Click Here</Button>
     </div>
    </div>
  );
}
