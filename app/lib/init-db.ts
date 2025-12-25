import sequelize from "./db";
import "@/app/models"; // relations register

export async function initDB() {
  await sequelize.authenticate();
  await sequelize.sync();
}
