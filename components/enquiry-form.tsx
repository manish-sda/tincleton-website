"use client";

import { Zap } from "lucide-react";
import { useActionState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";

const input = "mt-2 w-full rounded border-0 bg-white px-5 py-3.5 font-sans text-base font-normal normal-case tracking-normal text-ink placeholder:text-[#6b6b6b]";
const label = "font-heading text-[10px] font-semibold uppercase tracking-[2px] text-white";

const fields = [
  { name: "firstName", label: "First Name", placeholder: "e.g. John", autoComplete: "given-name", type: "text", required: true },
  { name: "lastName", label: "Last Name", placeholder: "e.g. Smith", autoComplete: "family-name", type: "text", required: true },
  { name: "email", label: "Email Address", placeholder: "e.g. john@youremail.com", autoComplete: "email", type: "email", required: true },
  { name: "phone", label: "Phone Number", placeholder: "e.g. 01305 000000", autoComplete: "tel", type: "tel", required: false },
];

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });

  if (state.status === "sent") {
    return <p role="status" className="mt-8 rounded bg-white p-6 text-ink">Thank you. We’ve received your enquiry and will be in touch.</p>;
  }
  return (
    <form action={action} className="mt-6 grid gap-5 sm:grid-cols-2">
      {fields.map(({ label: text, ...f }) => (
        <label key={f.name} className={label}>
          {text}
          <input {...f} defaultValue={state.values?.[f.name]} className={input} />
        </label>
      ))}
      <label className={`${label} sm:col-span-2`}>
        Let us know how we can help you
        <textarea name="message" required rows={4} placeholder="Type here" defaultValue={state.values?.message} className={input} />
      </label>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="sm:col-span-2">
        <button disabled={pending} className="inline-flex min-h-[46px] items-center gap-3 rounded bg-ink px-6 font-heading text-xs font-semibold uppercase text-white hover:bg-white hover:text-ink disabled:opacity-60">
          <Zap aria-hidden className="size-4 fill-current" />
          {pending ? "Sending…" : "Submit"}
        </button>
        {state.status === "error" && <p role="alert" className="mt-4 rounded bg-white p-4 text-sm text-ink">{state.message}</p>}
      </div>
    </form>
  );
}
