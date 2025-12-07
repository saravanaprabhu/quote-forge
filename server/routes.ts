import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPriceBookItemSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Price Book Items API
  
  // Get all price book items
  app.get("/api/price-book", async (req, res) => {
    try {
      const items = await storage.getAllPriceBookItems();
      res.json(items);
    } catch (error) {
      console.error("Error fetching price book items:", error);
      res.status(500).json({ message: "Failed to fetch price book items" });
    }
  });

  // Get single price book item
  app.get("/api/price-book/:id", async (req, res) => {
    try {
      const item = await storage.getPriceBookItem(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error fetching price book item:", error);
      res.status(500).json({ message: "Failed to fetch price book item" });
    }
  });

  // Create price book item
  app.post("/api/price-book", async (req, res) => {
    try {
      const parsed = insertPriceBookItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ 
          message: "Invalid request body", 
          errors: parsed.error.errors 
        });
      }
      const item = await storage.createPriceBookItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      console.error("Error creating price book item:", error);
      res.status(500).json({ message: "Failed to create price book item" });
    }
  });

  // Update price book item
  app.patch("/api/price-book/:id", async (req, res) => {
    try {
      const parsed = insertPriceBookItemSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ 
          message: "Invalid request body", 
          errors: parsed.error.errors 
        });
      }
      const item = await storage.updatePriceBookItem(req.params.id, parsed.data);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error updating price book item:", error);
      res.status(500).json({ message: "Failed to update price book item" });
    }
  });

  // Delete price book item
  app.delete("/api/price-book/:id", async (req, res) => {
    try {
      const deleted = await storage.deletePriceBookItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting price book item:", error);
      res.status(500).json({ message: "Failed to delete price book item" });
    }
  });

  return httpServer;
}
