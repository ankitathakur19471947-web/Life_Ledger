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
  userId: text("user_id").notNull(), // from auth users
  ambulanceId: integer("ambulance_id"), // null until assigned
  pickupHospitalId: integer("pickup_hospital_id"),
  dropoffHospitalId: integer("dropoff_hospital_id"),
  pickupAddress: text("pickup_address"),
  dropoffAddress: text("dropoff_address"),
  patientCondition: text("patient_condition"),
  ambulanceType: text("ambulance_type").notNull(),
  medicalStaff: json("medical_staff").$type<string[]>(), // ["Doctor", "Nurse"]
  equipment: json("equipment").$type<string[]>(), // ["Ventilator"]
  status: text("status").notNull().default("pending"), // pending, active, completed, cancelled
  scheduledFor: timestamp("scheduled_for"),
  totalPrice: integer("total_price"),
  paymentMethod: text("payment_method"), // UPI, Card, Cash
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertHospitalSchema = createInsertSchema(hospitals).omit({ id: true });
export const insertAmbulanceSchema = createInsertSchema(ambulances).omit({ id: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, createdAt: true });

export type Hospital = typeof hospitals.$inferSelect;
export type Ambulance = typeof ambulances.$inferSelect;
export type Booking = typeof bookings.$inferSelect;

export type CreateBookingRequest = z.infer<typeof insertBookingSchema>;
export type UpdateBookingRequest = Partial<CreateBookingRequest>;
