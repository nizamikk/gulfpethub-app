import { 
  type User, type InsertUser,
  type Business, type InsertBusiness,
  type Pet, type InsertPet,
  type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getBusinesses(filters?: { country?: string; city?: string; category?: string }): Promise<Business[]>;
  getBusinessById(id: string): Promise<Business | undefined>;
  createBusiness(business: InsertBusiness): Promise<Business>;
  
  getPets(filters?: { country?: string; city?: string; type?: string }): Promise<Pet[]>;
  getPetById(id: string): Promise<Pet | undefined>;
  createPet(pet: InsertPet): Promise<Pet>;
  
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private businesses: Map<string, Business>;
  private pets: Map<string, Pet>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.users = new Map();
    this.businesses = new Map();
    this.pets = new Map();
    this.contactMessages = new Map();
    this.seedData();
  }

  private seedData() {
    //todo: remove mock functionality - Sample businesses
    const sampleBusinesses: Business[] = [
      {
        id: randomUUID(),
        name: "Paws & Claws Pet Shop",
        category: "Pet Shop",
        services: ["Pet Food", "Accessories", "Toys", "Grooming Supplies"],
        city: "Dubai",
        country: "UAE",
        whatsapp: "971501234567",
        phone: "+971 4 123 4567",
        email: "info@pawsandclaws.ae",
        rating: 4.8,
        reviewCount: 124,
        image: "/api/placeholder-business.jpg",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Gulf Veterinary Clinic",
        category: "Veterinary",
        services: ["Surgery", "Vaccinations", "Check-ups", "Emergency Care", "Dental"],
        city: "Muscat",
        country: "Oman",
        whatsapp: "96891234567",
        phone: "+968 9123 4567",
        email: "contact@gulfvet.om",
        rating: 4.9,
        reviewCount: 89,
        image: "/api/placeholder-clinic.jpg",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Pampered Paws Grooming",
        category: "Grooming",
        services: ["Bath & Brush", "Haircut", "Nail Trim", "Spa Treatment"],
        city: "Riyadh",
        country: "Saudi Arabia",
        whatsapp: "966501234567",
        phone: "+966 50 123 4567",
        email: "hello@pamperedpaws.sa",
        rating: 4.7,
        reviewCount: 67,
        image: "/api/placeholder-grooming.jpg",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Pet Paradise Training Center",
        category: "Training",
        services: ["Obedience Training", "Puppy Classes", "Behavioral Consultation"],
        city: "Doha",
        country: "Qatar",
        whatsapp: "97455123456",
        phone: "+974 5512 3456",
        email: "train@petparadise.qa",
        rating: 4.6,
        reviewCount: 45,
        image: "/api/placeholder-training.jpg",
        status: "approved",
      },
    ];

    sampleBusinesses.forEach(b => this.businesses.set(b.id, b));

    //todo: remove mock functionality - Sample pets
    const samplePets: Pet[] = [
      {
        id: randomUUID(),
        name: "Luna",
        breed: "Persian Cat",
        type: "cat",
        age: "2 months",
        price: "150 OMR",
        city: "Muscat",
        country: "Oman",
        image: "/api/placeholder-cat.jpg",
        listingType: "sale",
        contactWhatsapp: "96891111111",
        contactPhone: "+968 9111 1111",
        contactEmail: "luna@example.om",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Max",
        breed: "Golden Retriever",
        type: "dog",
        age: "3 months",
        price: "Free",
        city: "Salalah",
        country: "Oman",
        image: "/api/placeholder-dog.jpg",
        listingType: "adoption",
        contactWhatsapp: "96892222222",
        contactPhone: "+968 9222 2222",
        contactEmail: "max@example.om",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Coco",
        breed: "African Grey Parrot",
        type: "bird",
        age: "1 year",
        price: "800 OMR",
        city: "Muscat",
        country: "Oman",
        image: "/api/placeholder-bird.jpg",
        listingType: "sale",
        contactWhatsapp: "96893333333",
        status: "approved",
      },
      {
        id: randomUUID(),
        name: "Bella",
        breed: "Holland Lop Rabbit",
        type: "rabbit",
        age: "4 months",
        price: "50 OMR",
        city: "Sohar",
        country: "Oman",
        image: "/api/placeholder-rabbit.jpg",
        listingType: "sale",
        contactWhatsapp: "96894444444",
        status: "approved",
      },
    ];

    samplePets.forEach(p => this.pets.set(p.id, p));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getBusinesses(filters?: { country?: string; city?: string; category?: string }): Promise<Business[]> {
    let results = Array.from(this.businesses.values()).filter(b => b.status === "approved");
    
    if (filters?.country) {
      results = results.filter(b => b.country.toLowerCase() === filters.country!.toLowerCase());
    }
    if (filters?.city) {
      results = results.filter(b => b.city.toLowerCase() === filters.city!.toLowerCase());
    }
    if (filters?.category) {
      results = results.filter(b => b.category.toLowerCase() === filters.category!.toLowerCase());
    }
    
    return results;
  }

  async getBusinessById(id: string): Promise<Business | undefined> {
    return this.businesses.get(id);
  }

  async createBusiness(insertBusiness: InsertBusiness): Promise<Business> {
    const id = randomUUID();
    const business: Business = {
      ...insertBusiness,
      id,
      rating: 0,
      reviewCount: 0,
      status: "pending",
    };
    this.businesses.set(id, business);
    return business;
  }

  async getPets(filters?: { country?: string; city?: string; type?: string }): Promise<Pet[]> {
    let results = Array.from(this.pets.values()).filter(p => p.status === "approved");
    
    if (filters?.country) {
      results = results.filter(p => p.country.toLowerCase() === filters.country!.toLowerCase());
    }
    if (filters?.city) {
      results = results.filter(p => p.city.toLowerCase() === filters.city!.toLowerCase());
    }
    if (filters?.type) {
      results = results.filter(p => p.type.toLowerCase() === filters.type!.toLowerCase());
    }
    
    return results;
  }

  async getPetById(id: string): Promise<Pet | undefined> {
    return this.pets.get(id);
  }

  async createPet(insertPet: InsertPet): Promise<Pet> {
    const id = randomUUID();
    const pet: Pet = {
      ...insertPet,
      id,
      status: "pending",
    };
    this.pets.set(id, pet);
    return pet;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
