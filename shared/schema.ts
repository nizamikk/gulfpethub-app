import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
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

export const businesses = pgTable("businesses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  services: text("services").array().notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  whatsapp: text("whatsapp"),
  phone: text("phone"),
  email: text("email"),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  image: text("image"),
  status: text("status").notNull().default("pending"),
});

export const insertBusinessSchema = createInsertSchema(businesses).omit({
  id: true,
  rating: true,
  reviewCount: true,
  status: true,
});

export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Business = typeof businesses.$inferSelect;

export const pets = pgTable("pets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  breed: text("breed").notNull(),
  type: text("type").notNull(),
  age: text("age"),
  price: text("price").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  image: text("image"),
  listingType: text("listing_type").notNull().default("sale"),
  contactWhatsapp: text("contact_whatsapp"),
  contactPhone: text("contact_phone"),
  contactEmail: text("contact_email"),
  status: text("status").notNull().default("pending"),
});

export const insertPetSchema = createInsertSchema(pets).omit({
  id: true,
  status: true,
});

export type InsertPet = z.infer<typeof insertPetSchema>;
export type Pet = typeof pets.$inferSelect;

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
});

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
