import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
    const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImR1bW15QGdtYWlsLmNvbSIsImV4cCI6MTc1NTkzMDA0Nn0.juowyT-LqtM7Efcct7C0bq5Nnxi9BJsq29upcYTsEEc"

    //const token = await request.headers.get("Authorization")?.split(" ")[1];

    if (!token) {
        return NextResponse.json({message: "トークンがありません"})
    }

    try {
        const secretKey = new TextEncoder().encode("next-market-app-book");
        const decodedJwt = await jwtVerify(token, secretKey);
        return NextResponse.next();
    } catch {
        return NextResponse.json({message: "トークンが正しくないので、ログインしてください"})
    }
}

export const config = {
    matcher: ["/api/item/create", "/api/item/update/:path*", "/api/item/delete/:path*"],
}