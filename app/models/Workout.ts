import { DataTypes, Model } from "sequelize";
import sequelize from "@/app/lib/db";

class Workout extends Model {}

Workout.init(
  {
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    trainerId: DataTypes.INTEGER,
    traineeId: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "Workout",
  }
);

export default Workout;
