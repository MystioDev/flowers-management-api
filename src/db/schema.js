const { mysqlTable, int, varchar, boolean } = require("drizzle-orm/mysql-core");

const users = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull().unique(),
});

const flowers = mysqlTable("flowers", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  color: varchar("color", { length: 255 }).notNull(),
  image: varchar("image", { length: 255 }).notNull(),
  isAngiosperm: boolean("is_angiosperm").notNull().default(false),
});

module.exports = { users, flowers };
