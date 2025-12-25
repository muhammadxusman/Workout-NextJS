import { NextResponse } from "next/server";
import { initDB } from "@/app/lib/init-db";
import bcrypt from "bcryptjs";
import User from "@/app/models/User";

export async function GET() {
  await initDB();

  const exists = await User.findOne({
    where: { email: "admin@admin.com" },
  });

  if (exists) {
    return NextResponse.json({ message: "Admin already exists" });
  }

  const hash = await bcrypt.hash("admin123", 10);

  await User.create({
    name: "Admin",
    email: "admin@admin.com",
    password: hash,
    role: "ADMIN",
    approved: true,
  });

  return NextResponse.json({ message: "Admin created" });
}
    