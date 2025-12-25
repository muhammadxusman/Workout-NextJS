"use client";
import { useEffect, useState } from "react";

export default function TraineeDashboard() {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);

  useEffect(() => {
    fetch("/api/workout/my")
      .then((res) => res.json())
      .then((data) => setWorkouts(data.workouts || []));

    fetch("/api/progress/my")
      .then((res) => res.json())
      .then((data) =>
        setCompletedIds(data.progress.map((p: any) => p.workoutId))
      );
  }, []);

  const markComplete = async (workoutId: number) => {
    await fetch("/api/progress/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workoutId }),
    });

    setCompletedIds([...completedIds, workoutId]);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">My Workouts</h1>

      {workouts.map((w) => {
        const completed = completedIds.includes(w.id);

        return (
          <div key={w.id} className="border p-3 mt-2">
            <h3 className="font-bold">{w.title}</h3>
            <p>{w.description}</p>

            <button
              disabled={completed}
              onClick={() => markComplete(w.id)}
              className={`mt-2 px-3 py-1 ${
                completed
                  ? "bg-gray-400"
                  : "bg-green-600 text-white"
              }`}
            >
              {completed ? "Completed ✅" : "Mark Complete"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
