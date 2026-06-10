"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type Status = "idle" | "sent" | "mailto" | "error";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [status, setStatus] = useState<Status>("idle");

  const schema = z.object({
    name: z.string().min(2, t.contact.required),
    email: z.string().email(t.contact.invalidEmail),
    subject: z.string().min(2, t.contact.required),
    message: z.string().min(10, t.contact.required),
    company: z.string().optional(), // honeypot
  });
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function openMailto(data: FormValues) {
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.assign(
      `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`,
    );
  }

  async function onSubmit(data: FormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean };

      if (res.ok && result.ok) {
        setStatus("sent");
        return;
      }
      if (result.fallback) {
        openMailto(data);
        setStatus("mailto");
        return;
      }
      setStatus("error");
    } catch {
      // Network error → fall back to the user's mail client.
      openMailto(data);
      setStatus("mailto");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      {(status === "sent" || status === "mailto") && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-whatsapp/30 bg-whatsapp/10 p-4">
          <Icon name="Check" className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />
          <div>
            <p className="text-sm font-semibold">
              {status === "sent" ? t.contact.successTitle : t.contact.successMailtoTitle}
            </p>
            <p className="text-sm text-fg-muted">
              {status === "sent" ? t.contact.success : t.contact.successMailto}
            </p>
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-sm text-red-500">{t.contact.error}</p>
        </div>
      )}

      {/* Honeypot — hidden from humans, catches bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">{t.contact.name}</label>
          <input className={inputCls} placeholder={t.contact.placeholderName} {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">{t.contact.email}</label>
          <input className={inputCls} placeholder={t.contact.placeholderEmail} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium">{t.contact.subject}</label>
        <input className={inputCls} placeholder={t.contact.placeholderSubject} {...register("subject")} />
        {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium">{t.contact.message}</label>
        <textarea
          rows={5}
          className={`${inputCls} resize-none`}
          placeholder={t.contact.placeholderMessage}
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <Button type="submit" className="mt-5 w-full" disabled={isSubmitting}>
        <Icon name={isSubmitting ? "Loader2" : "Send"} className={`h-4 w-4 ${isSubmitting ? "animate-spin" : ""}`} />
        {isSubmitting ? t.contact.sending : t.contact.send}
      </Button>
    </form>
  );
}
