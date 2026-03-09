import { z } from 'zod';
import { insertBookingSchema, bookings, hospitals, ambulances } from './schema';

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
      responses: {
        200: z.array(z.custom<typeof hospitals.$inferSelect>()),
      }
    }
  },
  ambulances: {
    list: {
      method: 'GET' as const,
      path: '/api/ambulances' as const,
      responses: {
        200: z.array(z.custom<typeof ambulances.$inferSelect>()),
      }
    }
  },
  bookings: {
    list: {
      method: 'GET' as const,
      path: '/api/bookings' as const,
      responses: {
        200: z.array(z.custom<typeof bookings.$inferSelect>()),
      }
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
