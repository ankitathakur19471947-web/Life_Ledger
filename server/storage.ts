import { db } from "./db";
import {
  hospitals,
  ambulances,
  bookings,
  type CreateBookingRequest,
  type UpdateBookingRequest,
  type Hospital,
  type Ambulance,
  type Booking,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Hospitals
  getHospitals(): Promise<Hospital[]>;
  getHospital(id: number): Promise<Hospital | undefined>;
  
  // Ambulances
  getAmbulances(): Promise<Ambulance[]>;
  getAmbulance(id: number): Promise<Ambulance | undefined>;
  
  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  getUserBookings(userId: string): Promise<Booking[]>;
  createBooking(booking: CreateBookingRequest & { userId: string }): Promise<Booking>;
  updateBooking(id: number, updates: UpdateBookingRequest): Promise<Booking>;
}

export class DatabaseStorage implements IStorage {
  async getHospitals(): Promise<Hospital[]> {
    return await db.select().from(hospitals);
  }

  async getHospital(id: number): Promise<Hospital | undefined> {
    const [hospital] = await db.select().from(hospitals).where(eq(hospitals.id, id));
    return hospital;
  }

  async getAmbulances(): Promise<Ambulance[]> {
    return await db.select().from(ambulances);
  }

  async getAmbulance(id: number): Promise<Ambulance | undefined> {
    const [ambulance] = await db.select().from(ambulances).where(eq(ambulances.id, id));
    return ambulance;
  }

  async getBookings(): Promise<Booking[]> {
    return await db.select().from(bookings);
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async getUserBookings(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async createBooking(booking: CreateBookingRequest & { userId: string }): Promise<Booking> {
    // Generate a mock total price if not provided
    const totalPrice = booking.totalPrice || Math.floor(Math.random() * 5000) + 1000;
    
    const [newBooking] = await db.insert(bookings)
      .values({ ...booking, totalPrice })
      .returning();
    return newBooking;
  }

  async updateBooking(id: number, updates: UpdateBookingRequest): Promise<Booking> {
    const [updated] = await db.update(bookings)
      .set(updates)
      .where(eq(bookings.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
