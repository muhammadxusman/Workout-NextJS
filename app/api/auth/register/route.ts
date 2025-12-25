import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/app/models/User";
import sequelize from "@/app/lib/db";

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { name, email, password, role } = body
        console.log("body",body)

        if (!name || !email || !password || !role) {
            return NextResponse.json(
                { error: "All Fields are required" },
                { status: 400 }
            )
        }

        if (!["TRAINER", "TRAINEE"].includes(role)) {
            return NextResponse.json(
                { error: "Invalid role" },
                { status: 400 }
            );
        }

        await sequelize.sync();

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return NextResponse.json(
                { error: "Email already registered" },
                { status: 400 }
            );
        }

        const HashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: HashedPassword,
            role,
            approved: false
        })

        return NextResponse.json({
            message: "Registered successfully, Waiting for admin approval."
        });
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            { error: "Some went wrong" },
            { status: 500 }
        )
    }

}