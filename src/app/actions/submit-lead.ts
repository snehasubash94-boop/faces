"use server";

import { insertLead } from "@/db/queries";

export async function submitLead(formData: {
  name: string;
  phone: string;
  email?: string;
  skinType?: string;
  packageId?: string;
  notes?: string;
  company?: string; // honeypot
}) {
  // Honeypot field check to silently drop spam bots
  if (formData.company) {
    console.log("Silently dropped spam submission via honeypot.");
    return { ok: true, simulated: true };
  }

  const name = (formData.name ?? "").trim();
  const phone = (formData.phone ?? "").trim();
  const email = (formData.email ?? "").trim() || null;
  const skinType = (formData.skinType ?? "").trim() || null;
  const packageId = (formData.packageId ?? "").trim() || null;
  const notes = (formData.notes ?? "").trim() || null;

  // Basic server-side validation
  if (!name) {
    return { ok: false, error: "Name is required." };
  }

  if (!phone || !/^[+0-9 ()-]{7,}$/.test(phone)) {
    return { ok: false, error: "A valid phone number is required (min 7 digits)." };
  }

  try {
    const result = await insertLead({
      name,
      phone,
      email,
      skinType,
      packageId,
      notes
    });

    return { 
      ok: true, 
      simulated: !!result.simulated 
    };
  } catch (error) {
    console.error("Failed to submit lead via server action:", error);
    return { 
      ok: false, 
      error: "An internal server error occurred. Please try again." 
    };
  }
}
