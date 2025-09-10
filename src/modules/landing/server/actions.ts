"use server";

import { db } from "@/db";
import { waitlist } from "@/db/schema/marketing";
import { sendEmail } from "@/lib/emails/resend";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { waitlistEmailTemplate } from "./email-templates";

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

    // Check if email already exists
    const [existingEmail] = await db
      .select()
      .from(waitlist)
      .where(eq(waitlist.email, validatedFields.data.email))
      .limit(1);

    if (!existingEmail) {
      // Insert email into waitlist (insert if new, update if exists)
      await db.insert(waitlist).values({
        email: validatedFields.data.email,
      });

      // Send email to user
      await sendEmail({
        from: "Simple IELTS <onboarding@resend.dev>",
        to: validatedFields.data.email,
        subject: "Welcome to Simple IELTS",
        html: waitlistEmailTemplate({ email: validatedFields.data.email }),
      });
    }

    revalidatePath("/");
    return { success: "Successfully added to waitlist!" };
  } catch (error) {
    console.error("Error adding to waitlist:", error);
    return { error: "Something went wrong. Please try again." };
  }
}
