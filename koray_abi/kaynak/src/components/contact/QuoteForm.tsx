"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  contactPage,
  requestTypeForService,
  requestTypes,
  type RequestTypeKey,
} from "@/data/contact";
import {
  buildQuoteMessage,
  contactEnabled,
  formSubmitPayload,
  formSubmitUrl,
  whatsappHref,
} from "@/lib/contact";
import { routes } from "@/lib/routes";
import { site } from "@/data/site";
import { useLocationSearch } from "@/lib/useLocationSearch";

type Ref = { slug: string; label: string };
const t = contactPage.form;

const input =
  "border border-field bg-side p-3 text-white outline-none placeholder:text-fg-4 focus:border-accent";
const btn =
  "cursor-pointer border-0 p-3.5 font-semibold disabled:cursor-not-allowed disabled:opacity-50";

/** FormSubmit yanıtı bu süreyi aşarsa istek kesilir; ziyaretçi tekrar deneyebilir. */
const SEND_TIMEOUT_MS = 30_000;

const requestFromParam: Record<string, RequestTypeKey> = { satis: "satis", kiralama: "kiralama" };

/**
 * Demo 6 teklif formu. "E-posta ile Gönder" talebi FormSubmit üzerinden doğrudan firmanın
 * e-posta adresine iletir. Gönderilemezse (hata, zaman aşımı, form aktive edilmemiş) Türkçe hata
 * mesajı gösterilir, form verileri korunur ve tekrar denenebilir; e-posta uygulaması açılmaz.
 * "WhatsApp ile Gönder" WhatsApp'ta hazır mesaj açar. Sitenin kendi sunucusu veri saklamaz.
 */
export function QuoteForm({ products, services }: { products: Ref[]; services: Ref[] }) {
  const [search] = useLocationSearch();
  const ctx = useMemo(() => {
    const p = new URLSearchParams(search);
    const product = products.find((x) => x.slug === p.get("urun"));
    const service = services.find((x) => x.slug === p.get("hizmet"));
    const req =
      requestFromParam[p.get("talep") ?? ""] ??
      (service ? requestTypeForService[service.slug] : undefined);
    return { subject: product?.label ?? service?.label ?? "", req: req ?? "" };
  }, [search, products, services]);

  const [subjectCleared, setSubjectCleared] = useState(false);
  const [reqOverride, setReqOverride] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const subject = subjectCleared ? "" : ctx.subject;
  const req = reqOverride ?? ctx.req;
  const disabled = !contactEnabled.whatsapp && !contactEnabled.email;
  // Gerçek firma bilgisi varken WhatsApp numarası yoksa buton hiç gösterilmez.
  const showWhatsapp = site.placeholder || contactEnabled.whatsapp;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const el = e.currentTarget;
    const form = new FormData(el);
    const val = (k: string) => String(form.get(k) ?? "").trim();
    const channel = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const requestType = requestTypes.find((r) => r.key === req)?.label;
    if (!val("name")) return setError(t.errorName);
    if (!requestType && !val("message") && !subject) return setError(t.errorMessage);
    if (!form.get("kvkk")) return setError(t.errorKvkk);
    setError("");
    setStatus("idle");
    const input = {
      requestType,
      subject,
      name: val("name"),
      company: val("company"),
      phone: val("phone"),
      email: val("email"),
      machine: val("machine"),
      message: val("message"),
    };
    if (channel === "whatsapp") {
      const href = whatsappHref(buildQuoteMessage(input));
      if (href) window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    const url = formSubmitUrl();
    if (!url) return;
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formSubmitPayload(input, val("_honey"))),
        signal: controller.signal,
      });
      // FormSubmit hata durumunda da HTTP 200 dönebilir; asıl sonuç gövdedeki "success" alanıdır.
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) !== "true") throw new Error("gönderilemedi");
      setStatus("sent");
      el.reset();
      setSubjectCleared(true);
      setReqOverride("");
    } catch {
      // Form verileri korunur; ziyaretçi tekrar gönderebilir.
      setStatus("idle");
      setError(controller.signal.aborted ? t.sendTimeout : t.sendFailed);
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3"
    >
      {subject && (
        <div className="col-span-full flex justify-between gap-2.5 border border-accent px-3.5 py-2.5 text-[14px]">
          <span>
            Konu: <b className="text-accent">{subject}</b>
          </span>
          <button
            type="button"
            onClick={() => setSubjectCleared(true)}
            aria-label="Konuyu kaldır"
            className="cursor-pointer border-0 bg-transparent p-0 text-fg-4 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}
      <select
        name="request"
        aria-label={t.requestPlaceholder}
        value={req}
        onChange={(e) => setReqOverride(e.target.value)}
        className={`${input} col-span-full`}
      >
        <option value="">{t.requestPlaceholder}</option>
        {requestTypes.map((r) => (
          <option key={r.key} value={r.key}>
            {r.label}
          </option>
        ))}
      </select>
      <input
        name="name"
        required
        autoComplete="name"
        placeholder={t.name}
        aria-label={t.name}
        className={input}
      />
      <input
        name="company"
        autoComplete="organization"
        placeholder={t.company}
        aria-label={t.company}
        className={input}
      />
      <input
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder={t.phone}
        aria-label={t.phone}
        className={input}
      />
      <input
        name="email"
        type="email"
        autoComplete="email"
        placeholder={t.email}
        aria-label={t.email}
        className={input}
      />
      <input
        name="machine"
        placeholder={t.machine}
        aria-label={t.machine}
        className={`${input} col-span-full`}
      />
      <textarea
        name="message"
        rows={4}
        placeholder={t.message}
        aria-label={t.message}
        className={`${input} col-span-full resize-y`}
      />
      {/* Bot tuzağı: görünmez; doluysa FormSubmit mesajı iletmez. */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label className="col-span-full flex gap-2 text-[13px] text-fg-4">
        <input type="checkbox" name="kvkk" className="m-[3px_3px_3px_4px]" />
        <span>
          {t.kvkkBefore}
          <Link href={routes.kvkk} target="_blank" className="underline underline-offset-2">
            {t.kvkkLink}
          </Link>
          {t.kvkkAfter}
        </span>
      </label>
      {status === "sent" && (
        <div
          role="status"
          className="col-span-full border-l-2 border-accent bg-side px-3.5 py-2.5 text-[14px] text-fg"
        >
          {t.sent}
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="col-span-full border-l-2 border-accent bg-side px-3.5 py-2.5 text-[14px] text-fg"
        >
          {error}
        </div>
      )}
      <div className="col-span-full grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2">
        {showWhatsapp && (
          <button
            type="submit"
            value="whatsapp"
            disabled={!contactEnabled.whatsapp}
            className={`${btn} on-accent bg-accent text-bg enabled:hover:bg-white`}
          >
            {t.whatsapp}
          </button>
        )}
        <button
          type="submit"
          value="email"
          disabled={!contactEnabled.email || status === "sending"}
          className={`${btn} border border-accent bg-transparent py-[13px] text-accent enabled:hover:bg-accent enabled:hover:text-bg`}
        >
          {status === "sending" ? t.sending : t.email_}
        </button>
      </div>
      <p className="col-span-full m-0 text-[13px] leading-[1.5] text-fg-4">
        {disabled ? t.disabled : t.howItWorks}
      </p>
    </form>
  );
}
