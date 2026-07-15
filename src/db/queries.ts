import "server-only";
import { db } from "./client";
import { PRODUCT_DETAILS, ProductDetail } from "@/content";

export async function getPublishedProducts(): Promise<ProductDetail[]> {
  if (!db) {
    return PRODUCT_DETAILS;
  }
  try {
    const result = await db.execute(
      "SELECT id, name, brand, category, price, description, image, size, skin_type as skinType, directions, ingredients, features FROM products WHERE published = 1"
    );
    if (result.rows.length === 0) {
      return PRODUCT_DETAILS; // Fallback if database is empty
    }
    return result.rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      brand: row.brand || undefined,
      category: row.category,
      price: row.price,
      description: row.description,
      image: row.image,
      size: row.size,
      skinType: row.skinType,
      directions: row.directions,
      ingredients: JSON.parse(row.ingredients || "[]"),
      features: JSON.parse(row.features || "[]")
    }));
  } catch (error) {
    console.error("Failed to fetch products from Turso, falling back to static copy:", error);
    return PRODUCT_DETAILS;
  }
}

export async function insertLead(lead: {
  name: string;
  phone: string;
  email?: string | null;
  skinType?: string | null;
  packageId?: string | null;
  notes?: string | null;
}) {
  if (!db) {
    console.warn("Database not configured. Lead submission simulated.");
    return { success: true, simulated: true };
  }
  try {
    await db.execute({
      sql: "INSERT INTO leads (name, phone, email, skin_type, package_id, notes) VALUES (?, ?, ?, ?, ?, ?)",
      args: [
        lead.name,
        lead.phone,
        lead.email || null,
        lead.skinType || null,
        lead.packageId || null,
        lead.notes || null
      ]
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to insert lead into Turso database:", error);
    throw error;
  }
}
