"use client";

import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import { enquiryIcons, enquiryTypes } from "@/content/enquiry";
import { Icon } from "./icons";
import { SolidIcon } from "./solid-icons";

const box = "mt-2 rounded-xl border border-[#cfcac3] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#8f8980]";
const focusRing = "focus-within:border-ink focus-within:shadow-[0_0_0_4px_rgb(255_172_40/0.35)]";
const field = "w-full bg-transparent px-4 py-3 text-base font-normal text-ink outline-none placeholder:text-[#767676]";
const label = "block text-sm font-semibold text-ink";

function Title({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <span className="flex items-center gap-3 font-heading text-[17px] font-semibold text-ink"><span className="text-sun">{icon}</span>{children}</span>;
}

const Required = () => <span className="text-[#c62828]" aria-hidden> *</span>;

function UkFlag() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className="h-5 w-[30px] shrink-0 rounded-[3px]">
      <clipPath id="uk-half"><path d="M30 20h30v20zv20H0zH0V0zV0h30z" /></clipPath>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#C8102E" strokeWidth="5" clipPath="url(#uk-half)" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
    </svg>
  );
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const v = state.values;

  if (state.status === "sent") {
    return (
      <div role="status" className="menu-in mt-8 rounded-xl bg-sand p-8">
        <Icon name="spark" className="size-9 text-sun" />
        <p className="mt-4 font-heading text-xl font-semibold text-ink">Thank you</p>
        <p className="mt-1">We’ve received your enquiry and will be in touch.</p>
      </div>
    );
  }
  return (
    <form action={action} className="mt-8 space-y-8">
      <fieldset>
        <legend><Title icon={<Icon name="spark" className="size-6" />}>What can we help with?</Title></legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {enquiryTypes.map((t) => (
            <label key={t} className="cursor-pointer max-sm:w-full">
              <input type="radio" name="service" value={t} defaultChecked={v?.service === t} className="peer sr-only" />
              <span className="flex min-h-12 items-center gap-3 rounded-full border border-[#cfcac3] bg-white px-5 text-[15px] font-medium text-ink transition-colors duration-300 hover:border-ink peer-checked:border-sun peer-checked:bg-sun peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                <SolidIcon name={enquiryIcons[t]} className="h-[18px] w-6" />{t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend><Title icon={<SolidIcon name="user" className="size-[22px]" />}>Your details</Title></legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <label className={label}>First name<Required />
            <span className={`block ${box} ${focusRing}`}><input name="firstName" type="text" required maxLength={80} autoComplete="given-name" placeholder="Enter your first name" defaultValue={v?.firstName} className={field} /></span>
          </label>
          <label className={label}>Last name<Required />
            <span className={`block ${box} ${focusRing}`}><input name="lastName" type="text" required maxLength={80} autoComplete="family-name" placeholder="Enter your last name" defaultValue={v?.lastName} className={field} /></span>
          </label>
          <label className={label}>Email address<Required />
            <span className={`flex items-center ${box} ${focusRing}`}><SolidIcon name="mail" className="ml-4 size-[18px] text-[#5c5c5c]" /><input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@domain.com" defaultValue={v?.email} className={`${field} pl-3`} /></span>
          </label>
          <label className={label}>Phone number <span className="font-normal text-[#5c5c5c]">(optional)</span>
            <span className={`flex overflow-hidden ${box} ${focusRing}`}>
              <span className="flex items-center gap-2 border-r border-[#cfcac3] bg-sand px-3.5 text-[15px]"><UkFlag /><span className="sr-only">United Kingdom </span>+44</span>
              <input name="phone" type="tel" maxLength={30} autoComplete="tel-national" placeholder="7123 456789" defaultValue={v?.phone} className={field} />
            </span>
          </label>
        </div>
      </fieldset>

      <label className="block">
        <Title icon={<SolidIcon name="chat" className="size-6" />}>Tell us about your project<Required /></Title>
        <span className={`mt-4! block ${box} ${focusRing}`}><textarea name="message" required maxLength={4000} rows={4} placeholder="Your property, current system or the problem you’re having..." defaultValue={v?.message} className={`${field} block min-h-28 resize-y`} /></span>
      </label>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.status === "error" && <p role="alert" className="menu-in rounded-lg border border-l-4 border-line border-l-[#c62828] bg-white p-4 text-sm text-ink">{state.message}</p>}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button disabled={pending} className="group/send inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#ffc65c] to-sun px-9 font-heading text-base font-semibold text-ink shadow-[0_12px_25px_-12px_rgb(255_172_40/0.9)] transition-[box-shadow,filter] duration-500 hover:shadow-[0_18px_30px_-12px_rgb(255_172_40)] hover:brightness-105 disabled:opacity-60">
          <SolidIcon name="send" className="size-[18px]" />
          {pending ? "Sending…" : "Send Enquiry"}
          <SolidIcon name="arrowRight" className="size-4 transition-transform duration-500 group-hover/send:translate-x-1" />
        </button>
        <p className="flex items-center gap-3 text-[13px] leading-snug text-[#5c5c5c] sm:border-l sm:border-line sm:pl-5"><SolidIcon name="shield" className="size-6 text-sun" /><span>We use your details to reply to you.<br />See our <Link href="/about/privacy-policy/" className="underline underline-offset-2 hover:text-ink">privacy policy</Link>.</span></p>
      </div>
    </form>
  );
}
