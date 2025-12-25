import { NextResponse } from "next/server";
import Workout from "@/app/models/Workout";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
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

    if (decoded.role !== "TRAINER" || decoded.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { title, description, traineeId } = await req.json();

    if (!title || !description || !traineeId) {
      return NextResponse.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }

    const workout = await Workout.create({
      title,
      description,
      traineeId,
      trainerId: decoded.id,
    });

    return NextResponse.json({ message: "Workout created", workout });
  } catch (err) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
