import sequelize from "../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await sequelize.authenticate()
        return NextResponse.json({ message: "DB Connected" })
    } catch (error) {
        return NextResponse.json({ error: "DB Failed" })
    }
}