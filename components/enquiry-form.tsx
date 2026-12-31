"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import { enquiryTypes } from "@/content/enquiry";
import { Icon } from "./icons";
import { buttonBase } from "./ui";

const input =
  "mt-2 block w-full rounded-lg border border-[#d9d4ce] bg-white px-4 py-3 text-base font-normal text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#767676] hover:border-[#a8a29a] focus:border-ink focus:shadow-[0_0_0_4px_rgb(255_172_40/0.35)]";
const label = "block text-sm font-semibold text-ink";
const legend = "font-heading text-[15px] font-semibold text-ink";

const fields = [
  { name: "firstName", label: "First name", autoComplete: "given-name", type: "text", required: true },
  { name: "lastName", label: "Last name", autoComplete: "family-name", type: "text", required: true },
  { name: "email", label: "Email address", autoComplete: "email", type: "email", required: true },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel", required: false },
];

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div role="status" className="menu-in mt-8 rounded-xl bg-white p-8">
        <Icon name="spark" className="size-9 text-sun" />
        <p className="mt-4 font-heading text-xl font-semibold text-ink">Thank you</p>
        <p className="mt-1">We’ve received your enquiry and will be in touch.</p>
      </div>
    );
  }
  return (
    <form action={action} className="mt-7 space-y-7">
      <fieldset>
        <legend className={legend}>What can we help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {enquiryTypes.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="service" value={t} defaultChecked={state.values?.service === t} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-[#d9d4ce] bg-white px-[18px] text-sm font-medium text-ink transition-colors duration-300 hover:border-ink peer-checked:border-sun peer-checked:bg-sun peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>Your details</legend>
        <div className="mt-3 grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {fields.map(({ label: text, ...f }) => (
            <label key={f.name} className={label}>
              {text}{!f.required && <span className="font-normal text-[#5c5c5c]"> (optional)</span>}
              <input {...f} defaultValue={state.values?.[f.name]} className={input} />
            </label>
          ))}
        </div>
      </fieldset>

      <label className={label}>
        <span className={legend}>Tell us about your project</span>
        <textarea name="message" required rows={4} placeholder="Your property, current system or the problem you’re having" defaultValue={state.values?.message} className={`${input} mt-3 resize-y`} />
      </label>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.status === "error" && <p role="alert" className="menu-in rounded-lg border-l-4 border-[#c62828] bg-white p-4 text-sm text-ink">{state.message}</p>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button disabled={pending} className={`${buttonBase} shrink-0 cursor-pointer bg-ink text-white hover:text-ink disabled:opacity-60`}>
          <Icon name="spark" className="size-5 text-sun transition-colors duration-500 group-hover/btn:text-ink" />
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-[13px] leading-snug text-[#5c5c5c]">We use your details to reply to you. See our <Link href="/about/privacy-policy/" className="underline underline-offset-2 hover:text-ink">privacy policy</Link>.</p>
      </div>
    </form>
  );
}
