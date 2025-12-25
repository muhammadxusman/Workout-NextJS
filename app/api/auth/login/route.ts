import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/app/models/User";

export async function POST(req: Request) {


    try {
        const { email, password } = await req.json();


        console.log(email,password)

        interface IUser {
            id: number;
            email: string;
            password: string;
            role: string;
            approved: boolean;
        }

        const user = await User.findOne({ where: { email } }) as IUser | null;

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        if (!user.approved) {
            return NextResponse.json(
                { error: "Account not approved by admin" },
                { status: 403 }
            );
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: "1d" }
        );

        const response = NextResponse.json({
            message: "Login successful",
            role: user.role,
        });

        // ✅ COOKIE SET HERE
       response.cookies.set("token", token, {
  httpOnly: true,
  secure: false,        // ✅ localhost ke liye MUST
  sameSite: "lax",      // ✅ redirect ke liye safe
  path: "/",
  maxAge: 60 * 60 * 24, // 1 day
});


        return response;
    } catch (err) {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
