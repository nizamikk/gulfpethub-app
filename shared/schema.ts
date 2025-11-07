import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").notNull().default("user"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export const businesses = pgTable("businesses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  category: text("category").array().notNull(),
  services: text("services").array().notNull(),
  address: text("address"),
  city: text("city").notNull(),
  country: text("country").notNull(),
  whatsapp: text("whatsapp"),
  phone: text("phone"),
  email: text("email"),
  facebook: text("facebook"),
  instagram: text("instagram"),
  twitter: text("twitter"),
  youtube: text("youtube"),
  googleMapUrl: text("google_map_url").notNull(),
  googleMapRating: real("google_map_rating"),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  image: text("image"),
  status: text("status").notNull().default("pending"),
  deactivatedReason: text("deactivated_reason"),
  submittedAt: timestamp("submitted_at").defaultNow(),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("businesses_status_idx").on(table.status),
  index("businesses_user_id_idx").on(table.userId),
  index("businesses_country_city_idx").on(table.country, table.city),
  index("businesses_submitted_at_idx").on(table.submittedAt),
]);

export const insertBusinessSchema = createInsertSchema(businesses).omit({
  id: true,
  userId: true,
  rating: true,
  reviewCount: true,
  status: true,
  deactivatedReason: true,
  submittedAt: true,
  approvedAt: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Business = typeof businesses.$inferSelect;

export const pets = pgTable("pets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  breed: text("breed"),
  type: text("type").notNull(),
  age: text("age"),
  price: text("price").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  image: text("image"),
  listingType: text("listing_type").notNull().default("sale"),
  contactWhatsapp: text("contact_whatsapp"),
  contactPhone: text("contact_phone").notNull(),
  contactEmail: text("contact_email"),
  status: text("status").notNull().default("pending"),
  deactivatedReason: text("deactivated_reason"),
  submittedAt: timestamp("submitted_at").defaultNow(),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("pets_status_idx").on(table.status),
  index("pets_user_id_idx").on(table.userId),
  index("pets_country_city_idx").on(table.country, table.city),
  index("pets_type_idx").on(table.type),
  index("pets_submitted_at_idx").on(table.submittedAt),
]);

export const insertPetSchema = createInsertSchema(pets).omit({
  id: true,
  userId: true,
  status: true,
  deactivatedReason: true,
  submittedAt: true,
  approvedAt: true,
  createdAt: true,
  updatedAt: true,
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
