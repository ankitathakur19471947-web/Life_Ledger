import { pgTable, serial, text, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Export the Replit Auth models
export * from "./models/auth";

export const hospitals = pgTable("hospitals", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  lat: text("lat").notNull(),
  lng: text("lng").notNull(),
  specialty: text("specialty").default("Multi-Specialty"),
  bedCount: integer("bed_count").default(100),
  phone: text("phone").default("1800-000-000"),
  rating: text("rating").default("4.5"),
  imageUrl: text("image_url"),
});

export const ambulances = pgTable("ambulances", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // Basic, ICU, Cardiac, Neonatal
  driverName: text("driver_name").notNull(),
  lat: text("lat").notNull(),
  lng: text("lng").notNull(),
  isAvailable: boolean("is_available").default(true),
  rating: text("rating").default("5.0"),
  basePrice: integer("base_price").notNull(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  ambulanceId: integer("ambulance_id"),
  pickupHospitalId: integer("pickup_hospital_id"),
  dropoffHospitalId: integer("dropoff_hospital_id"),
  pickupAddress: text("pickup_address"),
  dropoffAddress: text("dropoff_address"),
  patientCondition: text("patient_condition"),
  ambulanceType: text("ambulance_type").notNull(),
  medicalStaff: json("medical_staff").$type<string[]>(),
  equipment: json("equipment").$type<string[]>(),
  status: text("status").notNull().default("pending"),
  scheduledFor: timestamp("scheduled_for"),
  totalPrice: integer("total_price"),
  paymentMethod: text("payment_method"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── NEW: Reviews / Ratings ──
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id").notNull(),
  userId: text("user_id").notNull(),
  overallRating: integer("overall_rating").notNull(), // 1-5
  driverRating: integer("driver_rating").notNull(),   // 1-5
  ambulanceRating: integer("ambulance_rating").notNull(), // 1-5
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── NEW: Saved Locations ──
export const savedLocations = pgTable("saved_locations", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  label: text("label").notNull(), // "Home", "Work", "Other"
  address: text("address").notNull(),
  icon: text("icon").default("map-pin"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertHospitalSchema = createInsertSchema(hospitals).omit({ id: true });
export const insertAmbulanceSchema = createInsertSchema(ambulances).omit({ id: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, createdAt: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });
export const insertSavedLocationSchema = createInsertSchema(savedLocations).omit({ id: true, createdAt: true });

// Types
export type Hospital = typeof hospitals.$inferSelect;
export type Ambulance = typeof ambulances.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type SavedLocation = typeof savedLocations.$inferSelect;

export type CreateBookingRequest = z.infer<typeof insertBookingSchema>;
export type UpdateBookingRequest = Partial<CreateBookingRequest>;
export type CreateReviewRequest = z.infer<typeof insertReviewSchema>;
export type CreateSavedLocationRequest = z.infer<typeof insertSavedLocationSchema>;
