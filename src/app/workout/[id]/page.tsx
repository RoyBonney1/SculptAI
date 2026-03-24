"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";

type SetLog = {
  reps: string;
  weight: string;
};

type Exercise = {
  _id: string;
  name: string;
  sets: number;
  reps: string;
  weight: number;
  notes?: string;
};

type Workout = {
  day: string;
  focus: string;
  exercises: Exercise[];
};

type ExerciseLogs = {
  [exerciseId: string]: SetLog[];
};

const WorkoutPage = () => {
  const { id } = useParams();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [logs, setLogs] = useState<ExerciseLogs>({});
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const fetchWorkout = async () => {
      const res = await fetch(`/api/workouts/${id}`);
      const data = await res.json();
      setWorkout(data.workout);

      const initialLogs: ExerciseLogs = {};
      data.workout.exercises.forEach((exercise: Exercise) => {
        initialLogs[exercise._id] = Array.from(
          { length: exercise.sets },
          () => ({
            reps: "",
            weight: "",
          }),
        );
      });
      setLogs(initialLogs);
      setIsLoading(false);
    };

    if (id) fetchWorkout();
  }, [id]);

  const handleComplete = async () => {
    const formattedExercises = Object.entries(logs).map(
      ([exerciseId, sets]) => ({
        exerciseId,
        weight: Math.max(...sets.map((s) => parseFloat(s.weight) || 0)),
      }),
    );

    await fetch(`/api/workouts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exercises: formattedExercises }),
    });

    setCompleted(true);
  };

  const updateLog = (
    exerciseId: string,
    setIndex: number,
    field: "reps" | "weight",
    value: string,
  ) => {
    setLogs((prev) => {
      const updated = { ...prev };
      updated[exerciseId] = [...updated[exerciseId]];
      updated[exerciseId][setIndex] = {
        ...updated[exerciseId][setIndex],
        [field]: value,
      };
      return updated;
    });
  };

  if (isLoading) return <p className="text-muted-foreground p-8">Loading...</p>;
  if (!workout)
    return <p className="text-muted-foreground p-8">Workout not found.</p>;

  return (
    <div className="max-w-2xl mx-auto px-4 pt-8 pb-24">
      <div className="mb-8">
        <p
          className="text-xs font-medium uppercase tracking-wider mb-1"
          style={{ color: "#52B788" }}
        >
          {workout.focus}
        </p>
        <h1 className="text-3xl font-bold">{workout.day}</h1>
      </div>

      <div className="flex flex-col gap-4">
        {workout.exercises.map((exercise) => (
          <div
            key={exercise._id}
            className="p-5 rounded-2xl border bg-white"
            style={{ borderColor: "rgba(149,213,178,0.3)" }}
          >
            <h3 className="font-semibold text-base mb-1">{exercise.name}</h3>
            {exercise.notes && (
              <p className="text-xs text-muted-foreground mb-3">
                {exercise.notes}
              </p>
            )}
            <p className="text-xs text-muted-foreground mb-3">
              Target: {exercise.sets} sets x {exercise.reps} reps
            </p>

            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground font-medium px-1">
                <span>Set</span>
                <span>Reps</span>
                <span>Weight (lbs)</span>
              </div>

              {logs[exercise._id]?.map((setLog, setIndex) => (
                <div
                  key={setIndex}
                  className="grid grid-cols-3 gap-2 items-center"
                >
                  <div
                    className="text-sm font-medium px-3 py-2 rounded-lg text-center"
                    style={{
                      background: "rgba(149,213,178,0.15)",
                      color: "#2D6A4F",
                    }}
                  >
                    Set {setIndex + 1}
                  </div>
                  <input
                    type="text"
                    placeholder={exercise.reps}
                    value={setLog.reps}
                    onChange={(e) =>
                      updateLog(exercise._id, setIndex, "reps", e.target.value)
                    }
                    className="border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ borderColor: "rgba(149,213,178,0.4)" }}
                  />
                  <input
                    type="number"
                    placeholder={
                      exercise.weight > 0
                        ? `Last Max: ${exercise.weight} lbs`
                        : "0"
                    }
                    value={setLog.weight}
                    onChange={(e) =>
                      updateLog(
                        exercise._id,
                        setIndex,
                        "weight",
                        e.target.value,
                      )
                    }
                    className="border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ borderColor: "rgba(149,213,178,0.4)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        {completed ? (
          <div
            className="rounded-2xl p-5 text-sm"
            style={{
              background: "rgba(149,213,178,0.15)",
              border: "1px solid rgba(45,106,79,0.2)",
            }}
          >
            <p className="font-semibold mb-2" style={{ color: "#2D6A4F" }}>
              Workout logged!
            </p>
            <p className="text-muted-foreground">
              Great work. Next session, if you completed all your target reps
              with good form, increase the weight by <strong>5 lbs</strong> on
              each exercise. That's progressive overload — the key to consistent
              gains. Keep showing up and the results will come.
            </p>
          </div>
        ) : (
          <Button
            className="w-full py-6 text-base rounded-2xl"
            style={{ background: "#2D6A4F", color: "#fff" }}
            onClick={handleComplete}
          >
            Complete Workout
          </Button>
        )}
      </div>
    </div>
  );
};

export default WorkoutPage;
