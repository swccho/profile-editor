"use client";

import { useMemo, useState } from "react";

import { contact } from "@/data/contact";

function buildMailto(params: { name: string; email: string; message: string }) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${params.name}`);
  const body = encodeURIComponent(
    [`From: ${params.name}`, `Email: ${params.email}`, "", params.message].join("\n"),
  );
  return `mailto:${contact.email}?subject=${subject}&body=${body}`;
}

const fieldShell =
  "flex min-w-0 items-stretch gap-2 rounded-md border border-white/[0.09] bg-[#131518]/95 px-2.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] transition-[border-color,box-shadow] duration-200 focus-within:border-cyan-400/45 focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.2),0_0_20px_-8px_rgba(34,211,238,0.18)]";

const inputInner =
  "min-w-0 flex-1 border-0 bg-transparent font-mono text-base text-[#d4d4d4] outline-none placeholder:text-[#8b95a8] sm:text-[13px]";

const labelPrefix = "shrink-0 select-none pt-px font-mono text-[11px] text-[#569cd6] sm:text-[12px]";

// Client-only: mailto composition needs the visitor’s form values without adding a backend route.
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(
    () => buildMailto({ name, email, message }),
    [name, email, message],
  );

  const canSend = name.trim().length > 1 && email.includes("@") && message.trim().length > 3;

  return (
    <form
      className="flex flex-col gap-5 sm:gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSend) return;
        window.location.href = mailtoHref;
      }}
    >
      <div className={fieldShell}>
        <label className={labelPrefix} htmlFor="contact-name">
          name:
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputInner}
          placeholder="Ada Lovelace"
        />
      </div>

      <div className={fieldShell}>
        <label className={labelPrefix} htmlFor="contact-email">
          email:
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputInner}
          placeholder="you@team.com"
        />
      </div>

      <div className={`${fieldShell} items-start`}>
        <label className={`${labelPrefix} pt-1`} htmlFor="contact-message">
          message:
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className={`${inputInner} min-h-[7.5rem] resize-y leading-relaxed`}
          placeholder="What you’re building, timeline, and how I can help…"
        />
      </div>

      <div className="pt-0.5">
        <button
          type="submit"
          disabled={!canSend}
          className="inline-flex w-full items-center justify-center rounded-lg border border-cyan-300/55 bg-cyan-400/[0.22] px-4 py-2.5 font-mono text-[13px] font-semibold text-cyan-50 shadow-[0_0_32px_-10px_rgba(34,211,238,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,border-color,box-shadow,transform,opacity] duration-200 hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-cyan-300/[0.28] hover:shadow-[0_0_40px_-6px_rgba(34,211,238,0.62),0_12px_28px_-16px_rgba(0,0,0,0.35)] active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:border-white/[0.08] disabled:bg-white/[0.04] disabled:text-[#858585] disabled:shadow-none sm:w-auto sm:min-w-[12.5rem]"
        >
          {contact.formCta}
        </button>
        <p className="mt-2.5 max-w-prose font-mono text-[10px] leading-relaxed text-[#6b7280] sm:text-[11px]">
          {contact.formMicrocopy}
        </p>
      </div>
    </form>
  );
}
