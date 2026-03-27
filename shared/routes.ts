import { z } from 'zod';
import { insertBookingSchema, insertReviewSchema, insertSavedLocationSchema, bookings, hospitals, ambulances, reviews, savedLocations } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  hospitals: {
    list: {
      method: 'GET' as const,
      path: '/api/hospitals' as const,
      responses: { 200: z.array(z.custom<typeof hospitals.$inferSelect>()) }
    }
  },
  ambulances: {
    list: {
      method: 'GET' as const,
      path: '/api/ambulances' as const,
      responses: { 200: z.array(z.custom<typeof ambulances.$inferSelect>()) }
    }
  },
  bookings: {
    list: {
      method: 'GET' as const,
      path: '/api/bookings' as const,
      responses: { 200: z.array(z.custom<typeof bookings.$inferSelect>()) }
    },
    get: {
      method: 'GET' as const,
      path: '/api/bookings/:id' as const,
      responses: {
        200: z.custom<typeof bookings.$inferSelect>(),
        404: errorSchemas.notFound,
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/bookings' as const,
      input: insertBookingSchema,
      responses: {
        201: z.custom<typeof bookings.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/bookings/:id' as const,
      input: insertBookingSchema.partial(),
      responses: {
        200: z.custom<typeof bookings.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      }
    }
  },
  reviews: {
    create: {
      method: 'POST' as const,
      path: '/api/reviews' as const,
      input: insertReviewSchema,
      responses: {
        201: z.custom<typeof reviews.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    byBooking: {
      method: 'GET' as const,
      path: '/api/reviews/booking/:bookingId' as const,
      responses: { 200: z.array(z.custom<typeof reviews.$inferSelect>()) }
    },
    mine: {
      method: 'GET' as const,
      path: '/api/reviews/mine' as const,
      responses: { 200: z.array(z.custom<typeof reviews.$inferSelect>()) }
    },
    hasReviewed: {
      method: 'GET' as const,
      path: '/api/reviews/check/:bookingId' as const,
      responses: { 200: z.object({ hasReviewed: z.boolean() }) }
    }
  },
  savedLocations: {
    list: {
      method: 'GET' as const,
      path: '/api/saved-locations' as const,
      responses: { 200: z.array(z.custom<typeof savedLocations.$inferSelect>()) }
    },
    create: {
      method: 'POST' as const,
      path: '/api/saved-locations' as const,
      input: insertSavedLocationSchema,
      responses: {
        201: z.custom<typeof savedLocations.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/saved-locations/:id' as const,
      responses: { 200: z.object({ success: z.boolean() }) }
    }
  },
  ai: {
    recommend: {
      method: 'POST' as const,
      path: '/api/ai/recommend-ambulance' as const,
      input: z.object({ patientCondition: z.string() }),
      responses: {
        200: z.object({
          recommendedType: z.string(),
          reason: z.string(),
          suggestedEquipment: z.array(z.string()),
          suggestedStaff: z.array(z.string()),
        }),
        400: errorSchemas.validation,
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
