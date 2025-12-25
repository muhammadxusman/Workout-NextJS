// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import jwt from "jsonwebtoken";

// export function middleware(req: NextRequest) {
//   const token = req.cookies.get("token")?.value;

//   // Sirf dashboard protect karo
//   if (req.nextUrl.pathname.startsWith("/dashboard")) {
//     if (!token) {
//       return NextResponse.redirect(new URL("/login", req.url));
//     }

//     try {
//       const decoded: any = jwt.verify(
//         token,
//         process.env.JWT_SECRET as string
//       );

//       const role = decoded.role;
//       const path = req.nextUrl.pathname;

//       // 🛑 Role based access control
//       if (path.startsWith("/dashboard/admin") && role !== "ADMIN") {
//         return NextResponse.redirect(new URL("/login", req.url));
//       }

//       if (path.startsWith("/dashboard/trainer") && role !== "TRAINER") {
//         return NextResponse.redirect(new URL("/login", req.url));
//       }

//       if (path.startsWith("/dashboard/trainee") && role !== "TRAINEE") {
//         return NextResponse.redirect(new URL("/login", req.url));
//       }

//       return NextResponse.next();
//     } catch (err) {
//       return NextResponse.redirect(new URL("/login", req.url));
//     }
//   }
// }


export function middleware() {
  return;
}

