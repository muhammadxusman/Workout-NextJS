import sequelize from "@/app/lib/db";
import Workout from "@/app/models/Workout";
import { NextResponse } from "next/server";

export async function GET() {
  await sequelize.sync({ alter: true });
  return NextResponse.json({ message: "Workout table ready ✅" });
}
