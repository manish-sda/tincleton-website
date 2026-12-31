"use server";

import { Resend } from "resend";
import { z } from "zod";
import { enquiryTypes } from "@/content/enquiry";
import { site } from "@/lib/site";

const oneLine = (max: number) => z.string().trim().min(1).max(max).regex(/^[^\r\n]*$/);

const schema = z.object({
  service: z.enum(enquiryTypes).or(z.literal("")),
  firstName: oneLine(80),
  lastName: oneLine(80),
  email: z.email().max(200),
  phone: z.string().trim().max(40).regex(/^[\d\s()+\-.]*$/),
  message: z.string().trim().min(1).max(4000),
});

export type EnquiryState = { status: "idle" | "sent" | "error"; message?: string; values?: Record<string, string> };

export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Hidden field: people never see it, bots fill it in.
  if (form.get("company")) return { status: "sent" };

  const values = Object.fromEntries(["service", "firstName", "lastName", "email", "phone", "message"].map((k) => [k, String(form.get(k) ?? "")]));
  const parsed = schema.safeParse(values);
  if (!parsed.success) return { status: "error", message: "Please check your name, email, phone number and message, then try again.", values };

  const failed: EnquiryState = {
    status: "error",
    message: `Sorry, your enquiry was not sent. Please call ${site.phone.display} or email ${site.email}.`,
    values,
  };
  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    console.error("Enquiry form: email is not configured");
    return failed;
  }

  const d = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: ENQUIRY_FROM,
      to: ENQUIRY_TO,
      replyTo: d.email,
      subject: `Website enquiry from ${d.firstName} ${d.lastName}`,
      text: `Interested in: ${d.service || "not given"}\nName: ${d.firstName} ${d.lastName}\nEmail: ${d.email}\nPhone: ${d.phone || "not given"}\n\n${d.message}`,
    });
    if (error) {
      console.error("Enquiry form:", error.name);
      return failed;
    }
  } catch {
    console.error("Enquiry form: request to the email service failed");
    return failed;
  }
  return { status: "sent" };
}
