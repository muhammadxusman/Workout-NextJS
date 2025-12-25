import { DataTypes, Model } from "sequelize";
import sequelize from "@/app/lib/db";

class Progress extends Model {}

Progress.init(
  {
    workoutId: DataTypes.INTEGER,
    traineeId: DataTypes.INTEGER,
    completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    sequelize,
    modelName: "Progress",
  }
);

export default Progress;
