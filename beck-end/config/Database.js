import { Sequelize } from "sequelize";

const db = new Sequelize('learn_infinite_scroll', 'root', '', {
  host: "localhost",
  dialect: "mysql",
});

export default db;