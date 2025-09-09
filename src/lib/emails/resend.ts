import { CreateEmailOptions, Resend } from "resend";
import "server-only";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(options: CreateEmailOptions) {
  try {
    const { data, error } = await resend.emails.send(options);

    if (error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return { success: true, data };
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}
