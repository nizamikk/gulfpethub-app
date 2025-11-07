import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBusinessSchema, insertPetSchema, insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";

// Admin middleware - checks if user has admin role
const isAdmin = async (req: any, res: any, next: any) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  const userId = req.user.claims.sub;
  const user = await storage.getUser(userId);
  
  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admin access required" });
  }
  
  next();
};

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

  app.get("/api/category-counts", async (req, res) => {
    try {
      const counts = await storage.getCategoryCounts();
      res.json(counts);
    } catch (error) {
      console.error("Error fetching category counts:", error);
      res.status(500).json({ error: "Failed to fetch category counts" });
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

  app.put("/api/businesses/:id", isAuthenticated, async (req: any, res) => {
    try {
      const validationResult = insertBusinessSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const userId = req.user.claims.sub;
      const business = await storage.updateBusiness(req.params.id, userId, validationResult.data);
      
      if (!business) {
        return res.status(403).json({ error: "Forbidden: You can only update your own listings" });
      }
      
      res.json(business);
    } catch (error) {
      console.error("Error updating business:", error);
      res.status(500).json({ error: "Failed to update business" });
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

  app.put("/api/pets/:id", isAuthenticated, async (req: any, res) => {
    try {
      const validationResult = insertPetSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).toString()
        });
      }
      
      const userId = req.user.claims.sub;
      const pet = await storage.updatePet(req.params.id, userId, validationResult.data);
      
      if (!pet) {
        return res.status(403).json({ error: "Forbidden: You can only update your own listings" });
      }
      
      res.json(pet);
    } catch (error) {
      console.error("Error updating pet:", error);
      res.status(500).json({ error: "Failed to update pet" });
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

  // Object storage routes
  app.post("/api/objects/upload", isAuthenticated, async (req: any, res) => {
    try {
      if (!req.body || !req.body.file || !req.body.filename || !req.body.contentType) {
        return res.status(400).json({ error: "Missing file data" });
      }

      const { file, filename, contentType } = req.body;
      const userId = req.user.claims.sub;
      
      // Decode base64 file
      const buffer = Buffer.from(file, 'base64');
      
      const objectStorageService = new ObjectStorageService();
      const objectPath = await objectStorageService.uploadObject(buffer, filename, contentType, userId);
      
      res.json({ objectPath });
    } catch (error) {
      console.error("Error uploading file:", error);
      res.status(500).json({ error: "Failed to upload file" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req: any, res) => {
    try {
      // Get userId if authenticated, undefined if not
      const userId = req.user?.claims?.sub;
      const objectStorageService = new ObjectStorageService();
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      const canAccess = await objectStorageService.canAccessObjectEntity({
        objectFile,
        userId: userId,
      });
      if (!canAccess) {
        return res.sendStatus(403);
      }
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error accessing object:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.put("/api/pets/:id/image", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { imageURL } = req.body;

      if (!imageURL) {
        return res.status(400).json({ error: "imageURL is required" });
      }

      const objectStorageService = new ObjectStorageService();
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        imageURL,
        {
          owner: userId,
          visibility: "public",
        }
      );

      res.json({ objectPath });
    } catch (error) {
      console.error("Error setting pet image:", error);
      res.status(500).json({ error: "Failed to set pet image" });
    }
  });

  // Admin routes - require admin role
  app.get("/api/admin/businesses", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.query;
      const businesses = await storage.getAllBusinessesByStatus(status as string | undefined);
      res.json(businesses);
    } catch (error) {
      console.error("Error fetching businesses for admin:", error);
      res.status(500).json({ error: "Failed to fetch businesses" });
    }
  });

  app.get("/api/admin/pets", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.query;
      const pets = await storage.getAllPetsByStatus(status as string | undefined);
      res.json(pets);
    } catch (error) {
      console.error("Error fetching pets for admin:", error);
      res.status(500).json({ error: "Failed to fetch pets" });
    }
  });

  app.patch("/api/admin/businesses/:id/status", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      if (!["pending", "approved", "deactivated"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }
      const business = await storage.adminUpdateBusinessStatus(req.params.id, status);
      if (!business) {
        return res.status(404).json({ error: "Business not found" });
      }
      res.json(business);
    } catch (error) {
      console.error("Error updating business status:", error);
      res.status(500).json({ error: "Failed to update business status" });
    }
  });

  app.patch("/api/admin/pets/:id/status", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      if (!["pending", "approved", "deactivated"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }
      const pet = await storage.adminUpdatePetStatus(req.params.id, status);
      if (!pet) {
        return res.status(404).json({ error: "Pet not found" });
      }
      res.json(pet);
    } catch (error) {
      console.error("Error updating pet status:", error);
      res.status(500).json({ error: "Failed to update pet status" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
