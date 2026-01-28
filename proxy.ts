import { NextRequest, NextResponse } from "next/server";
import { userService } from "./services/user.service";
import { Roles } from "./constants/roles";

export async function proxy(request: NextRequest) {
    // conditions
    const { data } = await userService.getSession();
    console.log("Session data : ", data);

    let isAuthenticated = false;
    let isAdmin = false;

    if (data) {
        isAuthenticated = true;
        isAdmin = data?.user?.role === Roles.admin;
    } else {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (isAdmin && request.nextUrl.pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL('/admin-dashboard', request.url));
    }
    if (!isAdmin && request.nextUrl.pathname.startsWith('/admin-dashboard')) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }


    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard',
        '/dashboard/:path*',
        '/admin-dashboard',
        '/admin-dashboard/:path*',
    ],
}