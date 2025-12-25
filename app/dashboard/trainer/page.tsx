"use client";
import { useEffect, useState } from "react";

export default function TrainerDashboard() {
  const [progress, setProgress] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/progress/trainer")
      .then((res) => res.json())
      .then((data) => setProgress(data.progress || []));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Trainee Progress</h1>

      {progress.map((p) => (
        <div key={p.id} className="border p-3 mt-2">
          <p><b>Trainee:</b> {p.trainee?.name}</p>
          <p><b>Workout:</b> {p.workout?.title}</p>
          <p>
            <b>Status:</b>{" "}
            {p.completed ? "✅ Completed" : "⏳ Pending"}
          </p>
        </div>
      ))}
    </div>
  );
}
