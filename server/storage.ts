import { 
  type User, 
  type InsertUser, 
  type PriceBookItem, 
  type InsertPriceBookItem,
  users,
  priceBookItems 
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllPriceBookItems(): Promise<PriceBookItem[]>;
  getPriceBookItem(id: string): Promise<PriceBookItem | undefined>;
  createPriceBookItem(item: InsertPriceBookItem): Promise<PriceBookItem>;
  updatePriceBookItem(id: string, item: Partial<InsertPriceBookItem>): Promise<PriceBookItem | undefined>;
  deletePriceBookItem(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllPriceBookItems(): Promise<PriceBookItem[]> {
    return db.select().from(priceBookItems);
  }

  async getPriceBookItem(id: string): Promise<PriceBookItem | undefined> {
    const [item] = await db.select().from(priceBookItems).where(eq(priceBookItems.id, id));
    return item;
  }

  async createPriceBookItem(item: InsertPriceBookItem): Promise<PriceBookItem> {
    const [newItem] = await db.insert(priceBookItems).values(item).returning();
    return newItem;
  }

  async updatePriceBookItem(id: string, item: Partial<InsertPriceBookItem>): Promise<PriceBookItem | undefined> {
    const [updated] = await db
      .update(priceBookItems)
      .set(item)
      .where(eq(priceBookItems.id, id))
      .returning();
    return updated;
  }

  async deletePriceBookItem(id: string): Promise<boolean> {
    const result = await db.delete(priceBookItems).where(eq(priceBookItems.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
