"use client";

import { useState } from "react";
import { FiUser, FiMessageCircle, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { useTranslate } from "@/locales";
import { CONTACT_LIMITS } from "@/lib/contact-limits";

const benefitIcons = [FiUser, FiMessageCircle, FiCheckCircle];

const inputClass =
  "w-full rounded-lg bg-paper border border-stone px-4 py-2.5 text-sm text-ink placeholder:text-ink/70 focus:border-sage transition-colors";

export default function Contact() {
  const { t } = useTranslate();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const benefits = t("contact.benefits", { returnObjects: true }) as {
    title: string;
    text: string;
  }[];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="kontakt" className="studio-panel scroll-mt-20 rounded-t-[2rem] border-t border-sand px-5 py-16 sm:px-8 md:rounded-t-[4rem] md:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="studio-label mb-4">
            {t("contact.eyebrow")}
          </p>
          <h2 className="mb-4 text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-semibold leading-[1.08] tracking-tight text-ink">
            {t("contact.heading")}
          </h2>
          <p className="text-ink mb-10">{t("contact.subtitle")}</p>

          <ul className="space-y-6">
            {benefits.map((benefit, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <li key={benefit.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-lg text-ink">
                    <Icon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {benefit.title}
                    </p>
                    <p className="text-sm text-ink">{benefit.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-stone/25 bg-paper p-4 sm:p-6 md:p-8"
        >
          <div>
            <label htmlFor="contact-name" className="block text-xs font-medium text-ink mb-2">
              {t("contact.nameLabel")}
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={CONTACT_LIMITS.name}
              autoComplete="name"
              placeholder={t("contact.namePlaceholder")}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-medium text-ink mb-2">
              {t("contact.emailLabel")}
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={CONTACT_LIMITS.email}
              autoComplete="email"
              placeholder={t("contact.emailPlaceholder")}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-ink mb-2">
              {t("contact.messageLabel")}
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              maxLength={CONTACT_LIMITS.message}
              rows={4}
              placeholder={t("contact.messagePlaceholder")}
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="studio-button w-full disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? t("contact.sending") : t("contact.send")}
            {status !== "loading" && (
              <FiArrowRight aria-hidden="true" />
            )}
          </button>

          {status === "success" && (
            <p role="status" className="text-center text-sm font-medium text-ink">
              {t("contact.success")}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-center text-sm font-semibold text-ink">
              {t("contact.error")}
            </p>
          )}

          <p className="text-xs leading-relaxed text-ink">
            {t("contact.privacy")}
          </p>
        </form>
      </div>
    </section>
  );
}
