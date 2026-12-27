"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { SITE, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = PROFILE[locale].contactPage;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function sanitizeHeaderField(value: string): string {
    return value.replace(/[\r\n]+/g, " ").trim();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safeName = sanitizeHeaderField(name);
    const safeEmail = sanitizeHeaderField(email);
    const mailSubject =
      sanitizeHeaderField(subject) || `${SITE.name} — Portfolio Inquiry`;
    const lines = [
      locale === "tr" ? `Gönderen: ${safeName}` : `From: ${safeName}`,
      locale === "tr" ? `E-posta: ${safeEmail}` : `Email: ${safeEmail}`,
      "",
      message.replace(/\r\n/g, "\n").trim(),
    ];
    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = mailtoUrl;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs text-zinc-400"
          >
            {t.fields.name}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.fields.namePlaceholder}
            className="w-full rounded-lg border border-white/10 bg-[#05070d] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition focus:border-[#ff1e42]/65 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs text-zinc-400"
          >
            {t.fields.email}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.fields.emailPlaceholder}
            className="w-full rounded-lg border border-white/10 bg-[#05070d] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition focus:border-[#ff1e42]/65 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-xs text-zinc-400"
        >
          {t.fields.subject}
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          maxLength={140}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t.fields.subjectPlaceholder}
          className="w-full rounded-lg border border-white/10 bg-[#05070d] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition focus:border-[#ff1e42]/65 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs text-zinc-400"
        >
          {t.fields.message}
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          maxLength={1500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.fields.messagePlaceholder}
          className="w-full resize-y rounded-lg border border-white/10 bg-[#05070d] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition focus:border-[#ff1e42]/65 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff1e42] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff3858] hover:shadow-[0_0_20px_rgba(255,30,66,0.35)]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t.submitLabel}</span>
        </button>

        <span className="font-mono text-[11px] text-zinc-500">
          mailto: // zero-backend
        </span>
      </div>

      {sent && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-lg border border-[#ff1e42]/40 bg-[#ff1e42]/12 px-3.5 py-3 text-xs leading-relaxed text-[#ffd6de]"
        >
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d6d]" aria-hidden="true" />
          <span>{t.preparedNotice}</span>
        </div>
      )}

      <p className="text-xs text-zinc-500">{t.helperNote}</p>
    </form>
  );
}
