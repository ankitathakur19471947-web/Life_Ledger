import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { openai } from "./replit_integrations/audio/client"; // Reusing the openai client from audio integration

// Mock seed data function
async function seedDatabase() {
  const existingHospitals = await storage.getHospitals();
  if (existingHospitals.length === 0) {
    // Seed Hospitals
    await storage.getHospitals(); // Just to be safe
    // Note: To seed using DB directly since storage doesn't have createHospital
    const { db } = await import("./db");
    const { hospitals, ambulances } = await import("@shared/schema");
    
    await db.insert(hospitals).values([
      { name: "City General Hospital", city: "New York", address: "123 Health Ave", lat: "40.7128", lng: "-74.0060" },
      { name: "Mercy Medical Center", city: "New York", address: "456 Care Blvd", lat: "40.7200", lng: "-74.0100" },
      { name: "St. Jude's Hospital", city: "New York", address: "789 Hope St", lat: "40.7300", lng: "-73.9900" },
    ]);

    // Seed Ambulances
    await db.insert(ambulances).values([
      { name: "LifeLine Alpha", type: "Basic", driverName: "John Smith", lat: "40.7150", lng: "-74.0050", isAvailable: true, rating: "4.8", basePrice: 1500 },
      { name: "LifeLine Beta", type: "ICU", driverName: "Sarah Johnson", lat: "40.7180", lng: "-74.0020", isAvailable: true, rating: "4.9", basePrice: 5000 },
      { name: "LifeLine Gamma", type: "Cardiac", driverName: "Mike Davis", lat: "40.7250", lng: "-73.9950", isAvailable: true, rating: "5.0", basePrice: 6000 },
      { name: "LifeLine Delta", type: "Neonatal", driverName: "Emily Wilson", lat: "40.7100", lng: "-74.0150", isAvailable: true, rating: "4.9", basePrice: 7000 },
    ]);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Seed DB on startup
  seedDatabase().catch(console.error);

  // Hospitals API
  app.get(api.hospitals.list.path, async (req, res) => {
    const hospitals = await storage.getHospitals();
    res.json(hospitals);
  });

  // Ambulances API
  app.get(api.ambulances.list.path, async (req, res) => {
    const ambulances = await storage.getAmbulances();
    res.json(ambulances);
  });

  // Bookings API (Protected)
  app.get(api.bookings.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    // Admins could see all, but for now we'll just show user's bookings
    const userBookings = await storage.getUserBookings(userId);
    res.json(userBookings);
  });

  app.get(api.bookings.get.path, isAuthenticated, async (req: any, res) => {
    const booking = await storage.getBooking(Number(req.params.id));
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    // Simple authorization check
    if (booking.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: 'Forbidden' });
    }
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
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.bookings.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.bookings.update.input.parse(req.body);
      const id = Number(req.params.id);
      
      const booking = await storage.getBooking(id);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }
      
      const updated = await storage.updateBooking(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // AI Recommendation API
  app.post(api.ai.recommend.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.ai.recommend.input.parse(req.body);
      
      const prompt = `Given the following patient condition, recommend the best ambulance type (Basic, ICU, Cardiac, Neonatal), required medical staff (Doctor, Nurse, Paramedic), and required equipment (Ventilator, Oxygen Cylinder, Cardiac Monitor, Defibrillator, Stretcher).

Patient Condition: ${input.patientCondition}

Respond strictly in JSON format with the following keys:
- recommendedType (string)
- reason (string, brief explanation)
- suggestedEquipment (array of strings)
- suggestedStaff (array of strings)
`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const recommendation = JSON.parse(response.choices[0]?.message?.content || "{}");
      
      // Ensure the response matches the schema
      res.json({
        recommendedType: recommendation.recommendedType || "Basic",
        reason: recommendation.reason || "Based on the provided condition.",
        suggestedEquipment: recommendation.suggestedEquipment || [],
        suggestedStaff: recommendation.suggestedStaff || []
      });

    } catch (err) {
      console.error("AI Error:", err);
      res.status(500).json({ message: "Failed to generate recommendation" });
    }
  });

  return httpServer;
}
