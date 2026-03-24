import Workout from "../../../../models/workout";
import dbConnect from "../../../../lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  await dbConnect();

  const userWorkout = await Workout.findById(id);
  return NextResponse.json({ workout: userWorkout });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { exercises } = await req.json();
  await dbConnect();

  const userWorkout = await Workout.findById(id);

  exercises.forEach((log: { exerciseId: string; weight: number }) => {
    const exercise = userWorkout.exercises.id(log.exerciseId);
    if (exercise) {
      exercise.weight = log.weight;
    }
  });

  await userWorkout.save();
  return NextResponse.json({ success: true });
}
