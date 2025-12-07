import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const priceBookItems = pgTable("price_book_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
});

export const insertPriceBookItemSchema = createInsertSchema(priceBookItems).omit({
  id: true,
});

export type InsertPriceBookItem = z.infer<typeof insertPriceBookItemSchema>;
export type PriceBookItem = typeof priceBookItems.$inferSelect;
