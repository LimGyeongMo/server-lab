import { Sequelize } from "sequelize";
import { initializeUserModel } from "../models/User";

export const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./database.sqlite",
    logging: false,
});

export const User = initializeUserModel(sequelize);

export async function connectDatabase() {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
}
