import { NextResponse } from "next/server";
import Workout from "@/app/models/Workout";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  try {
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

    const workouts = await Workout.findAll({
      where: { traineeId: decoded.id },
    });

    return NextResponse.json({ workouts });
  } catch (err) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
