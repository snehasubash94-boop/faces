import { NextResponse } from "next/server";
import { getPublishedProducts } from "@/db/queries";

export const revalidate = 60; // Cache this route handler for 60 seconds (ISR)

export async function GET() {
  try {
    const products = await getPublishedProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("API failed to get products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
