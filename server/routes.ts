import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBusinessSchema, insertPetSchema, insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User listing routes
  app.get('/api/user/businesses', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const businesses = await storage.getUserBusinesses(userId);
      res.json(businesses);
    } catch (error) {
      console.error("Error fetching user businesses:", error);
      res.status(500).json({ message: "Failed to fetch businesses" });
    }
  });

  app.get('/api/user/pets', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const pets = await storage.getUserPets(userId);
      res.json(pets);
    } catch (error) {
      console.error("Error fetching user pets:", error);
      res.status(500).json({ message: "Failed to fetch pets" });
    }
  });

  // Update business status (with ownership check)
  app.patch('/api/businesses/:id/status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { status, deactivatedReason } = req.body;
      const business = await storage.updateBusinessStatus(req.params.id, userId, status, deactivatedReason);
      if (!business) {
        return res.status(403).json({ message: "Forbidden: You can only update your own listings" });
      }
      res.json(business);
    } catch (error) {
      console.error("Error updating business status:", error);
      res.status(500).json({ message: "Failed to update business status" });
    }
  });

  // Update pet status (with ownership check)
  app.patch('/api/pets/:id/status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { status, deactivatedReason } = req.body;
      const pet = await storage.updatePetStatus(req.params.id, userId, status, deactivatedReason);
      if (!pet) {
        return res.status(403).json({ message: "Forbidden: You can only update your own listings" });
      }
      res.json(pet);
    } catch (error) {
      console.error("Error updating pet status:", error);
      res.status(500).json({ message: "Failed to update pet status" });
    }
  });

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

  app.post("/api/businesses", isAuthenticated, async (req: any, res) => {
    try {
      const validationResult = insertBusinessSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const userId = req.user.claims.sub;
      const business = await storage.createBusiness(validationResult.data, userId);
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

  app.post("/api/pets", isAuthenticated, async (req: any, res) => {
    try {
      const validationResult = insertPetSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const userId = req.user.claims.sub;
      const pet = await storage.createPet(validationResult.data, userId);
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
