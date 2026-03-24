import Workout from "../../../models/workout";
import dbConnect from "../../../lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const clerkId = req.nextUrl.searchParams.get("clerkId");
  await dbConnect();

  const userWorkouts = await Workout.find({ clerkId });

  return NextResponse.json({ workouts: userWorkouts });
}
