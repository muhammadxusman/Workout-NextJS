import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Progress from "@/app/models/Progress";
import User from "@/app/models/User";
import Workout from "@/app/models/Workout";

export async function GET(req: Request) {
  const token = req.headers
    .get("cookie")
    ?.split("token=")[1]
    ?.split(";")[0];

  const decoded: any = jwt.verify(
    token!,
    process.env.JWT_SECRET as string
  );

  if (decoded.role !== "TRAINER") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const progress = await Progress.findAll({
    include: [
      {
        model: Workout,
        as: "workout",
        attributes: ["title"],
      },
      {
        model: User,
        as: "trainee",
        attributes: ["name"],
      },
    ],
  });

  return NextResponse.json({ progress });
}
