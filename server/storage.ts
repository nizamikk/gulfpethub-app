import { 
  users,
  businesses,
  pets,
  contactMessages,
  type User, type UpsertUser,
  type Business, type InsertBusiness,
  type Pet, type InsertPet,
  type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { db } from "./db";
import { eq, and, ilike, sql, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Business operations
  getBusinesses(filters?: { country?: string; city?: string; category?: string }): Promise<Business[]>;
  getBusinessById(id: string): Promise<Business | undefined>;
  getUserBusinesses(userId: string): Promise<Business[]>;
  createBusiness(business: InsertBusiness, userId: string): Promise<Business>;
  updateBusiness(id: string, userId: string, business: InsertBusiness): Promise<Business | undefined>;
  updateBusinessStatus(id: string, userId: string, status: string, deactivatedReason?: string): Promise<Business | undefined>;
  getCategoryCounts(): Promise<Record<string, number>>;
  
  // Pet operations
  getPets(filters?: { country?: string; city?: string; type?: string }): Promise<Pet[]>;
  getPetById(id: string): Promise<Pet | undefined>;
  getUserPets(userId: string): Promise<Pet[]>;
  createPet(pet: InsertPet, userId: string): Promise<Pet>;
  updatePet(id: string, userId: string, pet: InsertPet): Promise<Pet | undefined>;
  updatePetStatus(id: string, userId: string, status: string, deactivatedReason?: string): Promise<Pet | undefined>;
  
  // Contact message operations
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  
  // Admin operations
  getAllBusinessesByStatus(status?: string): Promise<Business[]>;
  getAllPetsByStatus(status?: string): Promise<Pet[]>;
  adminUpdateBusinessStatus(id: string, status: string): Promise<Business | undefined>;
  adminUpdatePetStatus(id: string, status: string): Promise<Pet | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          profileImageUrl: userData.profileImageUrl,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Business operations
  async getBusinesses(filters?: { country?: string; city?: string; category?: string }): Promise<Business[]> {
    const conditions = [eq(businesses.status, "approved")];
    
    if (filters?.country) {
      conditions.push(ilike(businesses.country, filters.country));
    }
    if (filters?.city) {
      conditions.push(ilike(businesses.city, filters.city));
    }
    if (filters?.category) {
      // Check if the category array contains the specified category
      conditions.push(sql`${businesses.category} @> ARRAY[${filters.category}]::text[]`);
    }
    
    return await db
      .select()
      .from(businesses)
      .where(and(...conditions))
      .orderBy(desc(businesses.submittedAt));
  }

  async getBusinessById(id: string): Promise<Business | undefined> {
    const [business] = await db.select().from(businesses).where(eq(businesses.id, id));
    return business;
  }

  async getUserBusinesses(userId: string): Promise<Business[]> {
    return await db.select().from(businesses).where(eq(businesses.userId, userId));
  }

  async createBusiness(insertBusiness: InsertBusiness, userId: string): Promise<Business> {
    const [business] = await db
      .insert(businesses)
      .values({
        ...insertBusiness,
        userId,
      })
      .returning();
    return business;
  }

  async updateBusiness(id: string, userId: string, updateData: InsertBusiness): Promise<Business | undefined> {
    // Verify ownership and update, setting status back to pending for re-approval
    const [business] = await db
      .update(businesses)
      .set({
        ...updateData,
        status: "pending",
        updatedAt: new Date(),
        submittedAt: new Date(),
      })
      .where(and(eq(businesses.id, id), eq(businesses.userId, userId)))
      .returning();
    return business;
  }

  async updateBusinessStatus(id: string, userId: string, status: string, deactivatedReason?: string): Promise<Business | undefined> {
    // Verify ownership before updating
    const [business] = await db
      .update(businesses)
      .set({ 
        status, 
        deactivatedReason,
        updatedAt: new Date() 
      })
      .where(and(eq(businesses.id, id), eq(businesses.userId, userId)))
      .returning();
    return business;
  }

  async getCategoryCounts(): Promise<Record<string, number>> {
    const approvedBusinesses = await db
      .select()
      .from(businesses)
      .where(eq(businesses.status, "approved"));

    const counts: Record<string, number> = {
      "Pet Shop": 0,
      "Veterinary": 0,
      "Grooming": 0,
      "Training": 0,
      "Boarding": 0,
      "Cattle Care": 0,
    };

    // Count businesses by category (businesses can have multiple categories)
    for (const business of approvedBusinesses) {
      const categories = Array.isArray(business.category) ? business.category : [];
      for (const cat of categories) {
        if (counts[cat] !== undefined) {
          counts[cat]++;
        }
      }
    }

    return counts;
  }

  // Pet operations
  async getPets(filters?: { country?: string; city?: string; type?: string }): Promise<Pet[]> {
    const conditions = [eq(pets.status, "approved")];
    
    if (filters?.country) {
      conditions.push(ilike(pets.country, filters.country));
    }
    if (filters?.city) {
      conditions.push(ilike(pets.city, filters.city));
    }
    if (filters?.type) {
      conditions.push(ilike(pets.type, filters.type));
    }
    
    return await db
      .select()
      .from(pets)
      .where(and(...conditions))
      .orderBy(desc(pets.submittedAt));
  }

  async getPetById(id: string): Promise<Pet | undefined> {
    const [pet] = await db.select().from(pets).where(eq(pets.id, id));
    return pet;
  }

  async getUserPets(userId: string): Promise<Pet[]> {
    return await db.select().from(pets).where(eq(pets.userId, userId));
  }

  async createPet(insertPet: InsertPet, userId: string): Promise<Pet> {
    const [pet] = await db
      .insert(pets)
      .values({
        ...insertPet,
        userId,
      })
      .returning();
    return pet;
  }

  async updatePet(id: string, userId: string, updateData: InsertPet): Promise<Pet | undefined> {
    // Verify ownership and update, setting status back to pending for re-approval
    const [pet] = await db
      .update(pets)
      .set({
        ...updateData,
        status: "pending",
        updatedAt: new Date(),
        submittedAt: new Date(),
      })
      .where(and(eq(pets.id, id), eq(pets.userId, userId)))
      .returning();
    return pet;
  }

  async updatePetStatus(id: string, userId: string, status: string, deactivatedReason?: string): Promise<Pet | undefined> {
    // Verify ownership before updating
    const [pet] = await db
      .update(pets)
      .set({ 
        status, 
        deactivatedReason,
        updatedAt: new Date() 
      })
      .where(and(eq(pets.id, id), eq(pets.userId, userId)))
      .returning();
    return pet;
  }

  // Contact message operations
  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const [message] = await db
      .insert(contactMessages)
      .values(insertMessage)
      .returning();
    return message;
  }

  // Admin operations
  async getAllBusinessesByStatus(status?: string): Promise<Business[]> {
    if (status) {
      return await db.select().from(businesses).where(eq(businesses.status, status)).orderBy(desc(businesses.submittedAt));
    }
    return await db.select().from(businesses).orderBy(desc(businesses.submittedAt));
  }

  async getAllPetsByStatus(status?: string): Promise<Pet[]> {
    if (status) {
      return await db.select().from(pets).where(eq(pets.status, status)).orderBy(desc(pets.submittedAt));
    }
    return await db.select().from(pets).orderBy(desc(pets.submittedAt));
  }

  async adminUpdateBusinessStatus(id: string, status: string): Promise<Business | undefined> {
    const updateData: any = { 
      status,
      updatedAt: new Date() 
    };
    
    // Set approvedAt timestamp when status changes to approved
    if (status === "approved") {
      updateData.approvedAt = new Date();
    }
    
    const [business] = await db
      .update(businesses)
      .set(updateData)
      .where(eq(businesses.id, id))
      .returning();
    return business;
  }

  async adminUpdatePetStatus(id: string, status: string): Promise<Pet | undefined> {
    const updateData: any = { 
      status,
      updatedAt: new Date() 
    };
    
    // Set approvedAt timestamp when status changes to approved
    if (status === "approved") {
      updateData.approvedAt = new Date();
    }
    
    const [pet] = await db
      .update(pets)
      .set(updateData)
      .where(eq(pets.id, id))
      .returning();
    return pet;
  }
}

export const storage = new DatabaseStorage();
