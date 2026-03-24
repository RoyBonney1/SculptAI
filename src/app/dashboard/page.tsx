"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";

type Workout = {
  _id: string;
  day: string;
  focus: string;
};

const DashboardPage = () => {
  const { user } = useUser();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchWorkouts = async () => {
      const res = await fetch(`/api/workouts?clerkId=${user.id}`);
      const data = await res.json();
      setWorkouts(data.workouts);
      setIsLoading(false);
    };

    fetchWorkouts();
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-1">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Your Workouts</h1>
        <p className="text-muted-foreground mt-1">
          Click a workout to start tracking.
        </p>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground text-sm">
          Loading your workouts...
        </p>
      ) : workouts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">No workouts yet.</p>
          <Link
            href="/generate-program"
            className="text-sm font-medium px-6 py-3 rounded-full text-white"
            style={{ background: "#2D6A4F" }}
          >
            Generate your plan
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {workouts.map((workout) => (
            <Link key={workout._id} href={`/workout/${workout._id}`}>
              <div
                className="p-5 rounded-2xl border cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
                style={{
                  borderColor: "rgba(45,106,79,0.3)",
                  background: "#fff",
                }}
              >
                <p
                  className="text-xs font-medium uppercase tracking-wider mb-1"
                  style={{ color: "#2D6A4F" }}
                >
                  {workout.focus}
                </p>
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "#1A1A1A" }}
                >
                  {workout.day}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
