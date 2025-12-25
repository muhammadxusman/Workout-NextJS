import { NextResponse } from "next/server";
import User from "@/app/models/User";
import Workout from "@/app/models/Workout";
import Progress from "@/app/models/Progress";

export async function GET() {
  const users = await User.count();
  const workouts = await Workout.count();
  const completed = await Progress.count({ where: { completed: true } });

  return NextResponse.json({
    users,
    workouts,
    completedWorkouts: completed,
  });
}
