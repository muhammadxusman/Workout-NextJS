import sequelize from "@/app/lib/db";
import Progress from "@/app/models/Progress";
import { NextResponse } from "next/server";

export async function GET() {
  await sequelize.sync({ alter: true });
  return NextResponse.json({ message: "Progress table ready ✅" });
}
