import { env } from "@/config/env";
import { cookies } from "next/headers";

export const userService = {
    getSession: async function () {
        try {
            const AUTH_URL = env.AUTH_URL;
            const cookieStore = await cookies();
            // console.log("From User Service : ", cookieStore.get("better-auth.session_token"));
            // cookieStore.set("test", "value"); // Server component e Cookie get kora jai set kora jaina

            const res = await fetch(`${AUTH_URL}/get-session`, {
                headers: {
                    cookie: cookieStore.toString(),
                },
                cache: "no-cache",
            });
            const session = await res.json();

            if (session === null) {
                return {
                    data: null,
                    error: {
                        messsage: "Session not found..."
                    }
                }
            }

            return {
                data: session,
                error: null
            }

        } catch (error) {
            console.error(error)
            return {
                data: null,
                error: {
                    message: "Something went wrong : "
                }
            }
        }
    }
}