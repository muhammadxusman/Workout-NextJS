import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Progress from "@/app/models/Progress";

export async function POST(req: Request) {
  const token = req.headers
    .get("cookie")
    ?.split("token=")[1]
    ?.split(";")[0];

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const decoded: any = jwt.verify(
    token,
    process.env.JWT_SECRET as string
  );

  if (decoded.role !== "TRAINEE") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { workoutId } = await req.json();

  await Progress.create({
    workoutId,
    traineeId: decoded.id,
    completed: true,
  });

  return NextResponse.json({ message: "Workout marked complete ✅" });
}
