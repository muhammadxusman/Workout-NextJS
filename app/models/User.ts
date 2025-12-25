import { DataTypes, Model } from "sequelize";
import sequelize from "@/app/lib/db";

class User extends Model {}

User.init(
  {
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password: DataTypes.STRING,
    role: DataTypes.STRING,
    approved: { type: DataTypes.BOOLEAN, defaultValue: false },
    trainerId: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "User",
  }
);

export default User;
