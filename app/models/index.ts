import User from "./User";
import Workout from "./Workout";
import Progress from "./Progress";

// User ↔ Workout
User.hasMany(Workout, { foreignKey: "trainerId", as: "createdWorkouts" });
User.hasMany(Workout, { foreignKey: "traineeId", as: "assignedWorkouts" });

Workout.belongsTo(User, { foreignKey: "trainerId", as: "trainer" });
Workout.belongsTo(User, { foreignKey: "traineeId", as: "trainee" });

// Workout ↔ Progress
Workout.hasMany(Progress, { foreignKey: "workoutId", as: "progress" });
Progress.belongsTo(Workout, { foreignKey: "workoutId", as: "workout" });

// User ↔ Progress
User.hasMany(Progress, { foreignKey: "traineeId", as: "progress" });
Progress.belongsTo(User, { foreignKey: "traineeId", as: "trainee" });

export { User, Workout, Progress };
