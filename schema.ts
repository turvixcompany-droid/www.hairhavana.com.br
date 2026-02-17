
import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zip: text("zip").notNull(), // CEP
  quantity: integer("quantity").default(1).notNull(),
  status: text("status", { enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"] }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({ 
  id: true, 
  status: true, 
  createdAt: true 
}).extend({
  phone: z.string().min(10, "Telefone inválido"),
  zip: z.string().min(8, "CEP inválido"),
  quantity: z.number().min(1, "Quantidade mínima é 1"),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
