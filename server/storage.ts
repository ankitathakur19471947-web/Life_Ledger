import { db } from "./db";
import {
  hospitals, ambulances, bookings, reviews, savedLocations,
  type CreateBookingRequest, type UpdateBookingRequest,
  type CreateReviewRequest, type CreateSavedLocationRequest,
  type Hospital, type Ambulance, type Booking, type Review, type SavedLocation,
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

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

  // Reviews
  createReview(review: CreateReviewRequest): Promise<Review>;
  getReviewsByBooking(bookingId: number): Promise<Review[]>;
  getUserReviews(userId: string): Promise<Review[]>;
  hasReviewedBooking(bookingId: number, userId: string): Promise<boolean>;

  // Saved Locations
  getSavedLocations(userId: string): Promise<SavedLocation[]>;
  createSavedLocation(loc: CreateSavedLocationRequest): Promise<SavedLocation>;
  deleteSavedLocation(id: number, userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // ── Hospitals ──
  async getHospitals(): Promise<Hospital[]> {
    return await db.select().from(hospitals);
  }
  async getHospital(id: number): Promise<Hospital | undefined> {
    const [h] = await db.select().from(hospitals).where(eq(hospitals.id, id));
    return h;
  }

  // ── Ambulances ──
  async getAmbulances(): Promise<Ambulance[]> {
    return await db.select().from(ambulances);
  }
  async getAmbulance(id: number): Promise<Ambulance | undefined> {
    const [a] = await db.select().from(ambulances).where(eq(ambulances.id, id));
    return a;
  }

  // ── Bookings ──
  async getBookings(): Promise<Booking[]> {
    return await db.select().from(bookings).orderBy(desc(bookings.createdAt));
  }
  async getBooking(id: number): Promise<Booking | undefined> {
    const [b] = await db.select().from(bookings).where(eq(bookings.id, id));
    return b;
  }
  async getUserBookings(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId)).orderBy(desc(bookings.createdAt));
  }
  async createBooking(booking: CreateBookingRequest & { userId: string }): Promise<Booking> {
    const totalPrice = booking.totalPrice || Math.floor(Math.random() * 5000) + 1000;
    const [newBooking] = await db.insert(bookings).values({ ...booking, totalPrice }).returning();
    return newBooking;
  }
  async updateBooking(id: number, updates: UpdateBookingRequest): Promise<Booking> {
    const [updated] = await db.update(bookings).set(updates).where(eq(bookings.id, id)).returning();
    return updated;
  }

  // ── Reviews ──
  async createReview(review: CreateReviewRequest): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }
  async getReviewsByBooking(bookingId: number): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.bookingId, bookingId));
  }
  async getUserReviews(userId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.userId, userId)).orderBy(desc(reviews.createdAt));
  }
  async hasReviewedBooking(bookingId: number, userId: string): Promise<boolean> {
    const existing = await db.select().from(reviews)
      .where(eq(reviews.bookingId, bookingId));
    return existing.some(r => r.userId === userId);
  }

  // ── Saved Locations ──
  async getSavedLocations(userId: string): Promise<SavedLocation[]> {
    return await db.select().from(savedLocations).where(eq(savedLocations.userId, userId));
  }
  async createSavedLocation(loc: CreateSavedLocationRequest): Promise<SavedLocation> {
    const [newLoc] = await db.insert(savedLocations).values(loc).returning();
    return newLoc;
  }
  async deleteSavedLocation(id: number, userId: string): Promise<void> {
    await db.delete(savedLocations).where(eq(savedLocations.id, id));
  }
}

export const storage = new DatabaseStorage();
