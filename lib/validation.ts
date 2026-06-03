import { z } from "zod";

export const bookingSchema = z.object({
  assetType: z.enum(["POOL_TABLE", "PS5_STATION"]),
  assetId: z.string().min(1).optional(),
  name: z.string().min(2).max(80),
  phone: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal("")),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  notes: z.string().max(500).optional()
}).refine((data) => data.endsAt > data.startsAt, {
  message: "End time must be after start time",
  path: ["endsAt"]
});

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(5).max(1000)
});

export const inventorySchema = z.object({
  name: z.string().min(2).max(80),
  category: z.enum(["SNACK", "DRINK", "COFFEE", "ENERGY_DRINK"]),
  quantity: z.coerce.number().int().min(0),
  lowStockAt: z.coerce.number().int().min(0),
  unitPrice: z.coerce.number().min(0)
});

export const tournamentSchema = z.object({
  name: z.string().min(2).max(120),
  game: z.string().min(2).max(80),
  startsAt: z.coerce.date()
});

export const sessionStartSchema = z.object({
  assetType: z.enum(["POOL_TABLE", "PS5_STATION"]),
  assetId: z.string().min(1),
  customerName: z.string().min(2).max(80).optional(),
  customerPhone: z.string().min(8).max(20).optional()
});
