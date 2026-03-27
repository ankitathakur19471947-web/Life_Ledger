import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { openai } from "./replit_integrations/audio/client";

async function seedDatabase() {
  const existingHospitals = await storage.getHospitals();
  if (existingHospitals.length === 0) {
    const { db } = await import("./db");
    const { hospitals, ambulances } = await import("@shared/schema");

    await db.insert(hospitals).values([
      { name: "Lilavati Hospital", city: "Mumbai", address: "Bandra West, Mumbai", lat: "19.0598", lng: "72.8295", specialty: "Multi-Specialty", bedCount: 323, phone: "022-2640-5959", rating: "4.8", imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400" },
      { name: "Fortis Hospital", city: "Mumbai", address: "Mulund West, Mumbai", lat: "19.1763", lng: "72.9562", specialty: "Cardiac Center", bedCount: 200, phone: "022-4245-6400", rating: "4.7", imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400" },
      { name: "Apollo Hospital", city: "Mumbai", address: "CBD Belapur, Navi Mumbai", lat: "19.0208", lng: "73.0298", specialty: "Super-Specialty", bedCount: 250, phone: "022-6750-0000", rating: "4.9", imageUrl: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400" },
      { name: "Kokilaben Hospital", city: "Mumbai", address: "Andheri West, Mumbai", lat: "19.1190", lng: "72.8340", specialty: "Neurology & Oncology", bedCount: 750, phone: "022-3066-1212", rating: "4.9", imageUrl: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400" },
      { name: "Hinduja Hospital", city: "Mumbai", address: "Mahim, Mumbai", lat: "19.0390", lng: "72.8490", specialty: "Transplant Center", bedCount: 351, phone: "022-2444-0060", rating: "4.8", imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400" },
      { name: "Max Healthcare", city: "Mumbai", address: "Thane West, Mumbai", lat: "19.2183", lng: "72.9780", specialty: "Orthopedics & Trauma", bedCount: 180, phone: "022-2580-0000", rating: "4.6", imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400" },
    ]);

    await db.insert(ambulances).values([
      { name: "LifeLine Alpha", type: "Basic", driverName: "Rajesh Kumar", lat: "19.0600", lng: "72.8300", isAvailable: true, rating: "4.9", basePrice: 800 },
      { name: "LifeLine Beta", type: "ICU", driverName: "Priya Singh", lat: "19.0700", lng: "72.8200", isAvailable: true, rating: "5.0", basePrice: 2500 },
      { name: "LifeLine Gamma", type: "Cardiac", driverName: "Arun Sharma", lat: "19.0890", lng: "72.8610", isAvailable: true, rating: "4.8", basePrice: 3200 },
      { name: "LifeLine Delta", type: "Neonatal", driverName: "Sunita Patel", lat: "19.0500", lng: "72.8400", isAvailable: true, rating: "4.9", basePrice: 4000 },
    ]);
  }
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);
  seedDatabase().catch(console.error);

  // ── Hospitals ──
  app.get(api.hospitals.list.path, async (req, res) => {
    const data = await storage.getHospitals();
    res.json(data);
  });

  // ── Ambulances ──
  app.get(api.ambulances.list.path, async (req, res) => {
    const data = await storage.getAmbulances();
    res.json(data);
  });

  // ── Bookings ──
  app.get(api.bookings.list.path, isAuthenticated, async (req: any, res) => {
    try {
      // If admin query param, return all bookings
      if (req.query.all === 'true') {
        const all = await storage.getBookings();
        return res.json(all);
      }
      const userId = req.user.claims.sub;
      const data = await storage.getUserBookings(userId);
      res.json(data);
    } catch (err) { throw err; }
  });

  app.get(api.bookings.get.path, isAuthenticated, async (req: any, res) => {
    const booking = await storage.getBooking(Number(req.params.id));
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  });

  app.post(api.bookings.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking({ ...input, userId });
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  app.patch(api.bookings.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.bookings.update.input.parse(req.body);
      const id = Number(req.params.id);
      const booking = await storage.getBooking(id);
      if (!booking) return res.status(404).json({ message: 'Booking not found' });
      const updated = await storage.updateBooking(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  // ── Reviews ──
  app.post(api.reviews.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.reviews.create.input.parse(req.body);
      const review = await storage.createReview({ ...input, userId });
      res.status(201).json(review);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get(api.reviews.byBooking.path, isAuthenticated, async (req: any, res) => {
    const data = await storage.getReviewsByBooking(Number(req.params.bookingId));
    res.json(data);
  });

  app.get(api.reviews.mine.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const data = await storage.getUserReviews(userId);
    res.json(data);
  });

  app.get(api.reviews.hasReviewed.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const hasReviewed = await storage.hasReviewedBooking(Number(req.params.bookingId), userId);
    res.json({ hasReviewed });
  });

  // ── Saved Locations ──
  app.get(api.savedLocations.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const data = await storage.getSavedLocations(userId);
    res.json(data);
  });

  app.post(api.savedLocations.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.savedLocations.create.input.parse(req.body);
      const loc = await storage.createSavedLocation({ ...input, userId });
      res.status(201).json(loc);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.savedLocations.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    await storage.deleteSavedLocation(Number(req.params.id), userId);
    res.json({ success: true });
  });

  // ── AI Recommendation ──
  app.post(api.ai.recommend.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.ai.recommend.input.parse(req.body);
      const prompt = `Given the following patient condition, recommend the best ambulance type (Basic, ICU, Cardiac, Neonatal), required medical staff (Doctor, Nurse, Paramedic), and required equipment (Ventilator, Oxygen Cylinder, Cardiac Monitor, Defibrillator, Stretcher).

Patient Condition: ${input.patientCondition}

Respond strictly in JSON format with keys: recommendedType, reason, suggestedEquipment (array), suggestedStaff (array).`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const recommendation = JSON.parse(response.choices[0]?.message?.content || "{}");
      res.json({
        recommendedType: recommendation.recommendedType || "Basic",
        reason: recommendation.reason || "Based on the provided condition.",
        suggestedEquipment: recommendation.suggestedEquipment || [],
        suggestedStaff: recommendation.suggestedStaff || [],
      });
    } catch (err) {
      console.error("AI Error:", err);
      res.status(500).json({ message: "Failed to generate recommendation" });
    }
  });

  return httpServer;
}
