import { Sequelize } from "sequelize";
import mysql2 from "mysql2";

const sequelize = new Sequelize(
  "WorkoutDB",
  "root",
  "usman0336",
  {
    host: "localhost",
    dialect: "mysql",
    dialectModule: mysql2,
    logging: false,
  }
);

export default sequelize;
