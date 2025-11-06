import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBusinessSchema, insertPetSchema, insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/businesses", async (req, res) => {
    try {
      const { country, city, category } = req.query;
      const businesses = await storage.getBusinesses({
        country: country as string | undefined,
        city: city as string | undefined,
        category: category as string | undefined,
      });
      res.json(businesses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch businesses" });
    }
  });

  app.get("/api/businesses/:id", async (req, res) => {
    try {
      const business = await storage.getBusinessById(req.params.id);
      if (!business) {
        return res.status(404).json({ error: "Business not found" });
      }
      res.json(business);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch business" });
    }
  });

  app.post("/api/businesses", async (req, res) => {
    try {
      const validationResult = insertBusinessSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const business = await storage.createBusiness(validationResult.data);
      res.status(201).json(business);
    } catch (error) {
      res.status(500).json({ error: "Failed to create business" });
    }
  });

  app.get("/api/pets", async (req, res) => {
    try {
      const { country, city, type } = req.query;
      const pets = await storage.getPets({
        country: country as string | undefined,
        city: city as string | undefined,
        type: type as string | undefined,
      });
      res.json(pets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pets" });
    }
  });

  app.get("/api/pets/:id", async (req, res) => {
    try {
      const pet = await storage.getPetById(req.params.id);
      if (!pet) {
        return res.status(404).json({ error: "Pet not found" });
      }
      res.json(pet);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pet" });
    }
  });

  app.post("/api/pets", async (req, res) => {
    try {
      const validationResult = insertPetSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const pet = await storage.createPet(validationResult.data);
      res.status(201).json(pet);
    } catch (error) {
      res.status(500).json({ error: "Failed to create pet listing" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validationResult = insertContactMessageSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const message = await storage.createContactMessage(validationResult.data);
      res.status(201).json(message);
    } catch (error) {
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
