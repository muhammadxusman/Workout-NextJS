import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Progress from "@/app/models/Progress";

export async function GET(req: Request) {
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

  const progress = await Progress.findAll({
    where: { traineeId: decoded.id },
  });

  return NextResponse.json({ progress });
}
