"use server";

import { db } from "@/db";
import { waitlist } from "@/db/schema/marketing";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export async function addToWaitlist(formData: FormData) {
  try {
    const email = formData.get("email") as string;

    // Validate email
    const validatedFields = waitlistSchema.safeParse({ email });
    if (!validatedFields.success) {
      return { error: "Please enter a valid email address" };
    }

    // Upsert email into waitlist (insert if new, update if exists)
    await db
      .insert(waitlist)
      .values({
        email: validatedFields.data.email,
      })
      .onConflictDoUpdate({
        target: waitlist.email,
        set: {
          email: validatedFields.data.email,
        },
      });

    revalidatePath("/");
    return { success: "Successfully added to waitlist!" };
  } catch (error) {
    console.error("Error adding to waitlist:", error);
    return { error: "Something went wrong. Please try again." };
  }
}
