"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { trackFormStart } from "@/components/AnalyticsPageViews";
import { PENDING_LEAD_STORAGE_KEY } from "@/components/LeadConversion";
import { captureCurrentAttribution } from "@/lib/attribution";
import type { BuyerResource } from "@/lib/buyer-resources";
import { CONTACT, FORM_OPTIONS } from "@/lib/project";

type FormStatus = "idle" | "sending" | "error";

interface RegisterFormProps {
  variant?: "dark" | "light";
  compact?: boolean;
  formName?: "hero" | "register" | "blog" | "location" | "buyer_resource";
  headingId?: string;
  heading?: string;
  subheading?: string;
  defaultInterest?: string;
  requestedResource?: BuyerResource["id"];
}

export function RegisterForm({
  variant = "dark",
  compact = false,
  formName = "register",
  headingId,
  heading = "Stay in the loop.",
  subheading = "Register with Team Arora for VIP alerts the moment Trinity Point releases 42′, 45′ & 47′ floor plans and first-release pricing.",
  defaultInterest = "",
  requestedResource,
}: RegisterFormProps) {
  const uid = useId();
  const formHeadingId = headingId ?? `${uid}-heading`;
  const router = useRouter();
  const submissionIdRef = useRef<string | null>(null);
  const startedRef = useRef(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const dark = variant === "dark";

  const wrapperClass = dark
    ? "rounded-none border border-tp-cyan/35 bg-tp-charcoal/94 p-6 text-white shadow-2xl backdrop-blur-md sm:p-8"
    : "rounded-none border border-tp-stone bg-white p-6 text-tp-ink shadow-sm sm:p-8";

  const labelClass = dark
    ? "mb-1.5 block text-xs font-medium tracking-wide text-white/90"
    : "mb-1.5 block text-xs font-semibold tracking-wide text-tp-muted";

  const inputClass = dark
    ? "w-full rounded-none border border-white/25 bg-tp-obsidian/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-tp-cyan focus:outline-none"
    : "w-full rounded-none border border-tp-stone bg-tp-mist/60 px-3.5 py-2.5 text-sm text-tp-ink placeholder:text-tp-muted/60 transition-colors focus:border-tp-cyan-deep focus:outline-none";

  function handleFormInteraction() {
    if (!startedRef.current) {
      startedRef.current = true;
      trackFormStart(formName);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setErrorMessage("");

    try {
      submissionIdRef.current ??= crypto.randomUUID();
      const pageUrl = window.location.href;
      const attribution = captureCurrentAttribution();

      const payload = {
        firstName: String(formData.get("firstName") ?? "").trim(),
        lastName: String(formData.get("lastName") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        isRealtor: String(formData.get("isRealtor") ?? ""),
        workingWithRealtor: String(
          formData.get("workingWithRealtor") ?? "",
        ),
        interest: String(formData.get("interest") ?? ""),
        heardAbout: String(formData.get("heardAbout") ?? ""),
        message: String(formData.get("message") ?? "").trim(),
        website: String(formData.get("website") ?? ""),
        consent: formData.get("consent") === "on",
        smsConsent: formData.get("smsConsent") === "on",
        formName,
        requestedResource,
        pageUrl,
        attribution,
        submissionId: submissionIdRef.current,
      };

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = (await res.json().catch(() => ({}))) as {
        leadAccepted?: boolean;
        leadId?: string;
        error?: string;
      };

      if (!res.ok || !body.leadAccepted || !body.leadId) {
        throw new Error(
          body.error ||
            "We could not submit your registration. Please try again or call 416-910-8923.",
        );
      }

      try {
        sessionStorage.setItem(
          PENDING_LEAD_STORAGE_KEY,
          JSON.stringify({
            id: body.leadId,
            time: Date.now(),
            formName: `vales_of_humber_${formName}`,
            interest: payload.interest,
            isRealtor: payload.isRealtor,
          }),
        );
      } catch {
        // Blocked storage must not prevent confirmation navigation.
      }

      form.reset();
      submissionIdRef.current = null;
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call Team Arora at 416-910-8923.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFormInteraction}
      className={wrapperClass}
      aria-labelledby={formHeadingId}
      aria-busy={status === "sending"}
    >
      <p className={`eyebrow ${dark ? "text-tp-coral" : "text-tp-coral-deep"}`}>
        {requestedResource
          ? "Vales of the Humber buyer request"
          : "Vales of the Humber · Brampton VIP List"}
      </p>
      <h2
        id={formHeadingId}
        className={`mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl ${
          dark ? "text-white" : "text-tp-ink"
        }`}
      >
        {heading}
      </h2>
      <p
        className={`mt-2 text-xs leading-relaxed sm:text-sm ${
          dark ? "text-white/75" : "text-tp-muted"
        }`}
      >
        {subheading}
      </p>

      <div className="mt-5 space-y-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-first`} className={labelClass}>
              First name *
            </label>
            <input
              id={`${uid}-first`}
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              maxLength={80}
              placeholder="First name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-last`} className={labelClass}>
              Last name *
            </label>
            <input
              id={`${uid}-last`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              maxLength={80}
              placeholder="Last name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-email`} className={labelClass}>
              Email address *
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-phone`} className={labelClass}>
              Phone number *
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={10}
              maxLength={40}
              placeholder="(416) 555-0199"
              className={inputClass}
            />
          </div>
        </div>

        <div
          className={compact ? "space-y-3.5" : "grid gap-3.5 sm:grid-cols-2"}
        >
          <div>
            <label htmlFor={`${uid}-interest`} className={labelClass}>
              Lot width of interest *
            </label>
            <select
              id={`${uid}-interest`}
              name="interest"
              required
              defaultValue={defaultInterest || ""}
              className={inputClass}
            >
              <option
                value=""
                disabled
                className={
                  dark ? "bg-tp-obsidian text-white" : "bg-white text-tp-ink"
                }
              >
                Select lot width
              </option>
              {FORM_OPTIONS.interest.map((option) => (
                <option
                  key={option}
                  value={option}
                  className={
                    dark ? "bg-tp-obsidian text-white" : "bg-white text-tp-ink"
                  }
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          {!compact && (
            <div>
              <label htmlFor={`${uid}-working`} className={labelClass}>
                Working with a REALTOR®? *
              </label>
              <select
                id={`${uid}-working`}
                name="workingWithRealtor"
                required
                defaultValue=""
                className={inputClass}
              >
                <option
                  value=""
                  disabled
                  className={
                    dark ? "bg-tp-obsidian text-white" : "bg-white text-tp-ink"
                  }
                >
                  Please select
                </option>
                {FORM_OPTIONS.workingWithRealtor.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className={
                      dark
                        ? "bg-tp-obsidian text-white"
                        : "bg-white text-tp-ink"
                    }
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Required unselected REALTOR® radio group (maps directly to Navera's shared Sheet column G) */}
        <fieldset
          className={`rounded-none border px-3.5 py-2.5 ${
            dark
              ? "border-white/20 bg-tp-obsidian/55"
              : "border-tp-stone bg-tp-mist/70"
          }`}
        >
          <legend
            className={`px-1 text-xs font-semibold ${
              dark ? "text-white/90" : "text-tp-ink"
            }`}
          >
            Are you a REALTOR®? *
          </legend>
          <div className="mt-1 flex items-center gap-6 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="isRealtor"
                value="no"
                required
                className={`h-4 w-4 ${
                  dark ? "accent-tp-cyan" : "accent-tp-cyan-deep"
                }`}
              />
              <span>No</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="isRealtor"
                value="yes"
                required
                className={`h-4 w-4 ${
                  dark ? "accent-tp-cyan" : "accent-tp-cyan-deep"
                }`}
              />
              <span>Yes</span>
            </label>
          </div>
        </fieldset>

        {!compact && (
          <>
            <div>
              <label htmlFor={`${uid}-heard`} className={labelClass}>
                How did you hear about Vales of the Humber?
              </label>
              <select
                id={`${uid}-heard`}
                name="heardAbout"
                defaultValue="Google Search"
                className={inputClass}
              >
                {FORM_OPTIONS.heardAbout.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className={
                      dark
                        ? "bg-tp-obsidian text-white"
                        : "bg-white text-tp-ink"
                    }
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-message`} className={labelClass}>
                Questions or preferences (optional)
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={2}
                maxLength={1500}
                placeholder="Preferred lot width (42′, 45′ or 47′), bedrooms, closing timeline, or comparison with Orchard Park / Navera..."
                className={inputClass}
              />
            </div>
          </>
        )}

        {/* Anti-spam honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Consent checkboxes */}
        <div className="space-y-2 pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed">
            <input
              type="checkbox"
              name="consent"
              required
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                dark ? "accent-tp-cyan" : "accent-tp-cyan-deep"
              }`}
            />
            <span className={dark ? "text-white/80" : "text-tp-muted"}>
              I agree to receive email and phone updates from{" "}
              <strong className={dark ? "text-white" : "text-tp-ink"}>
                {CONTACT.team}
              </strong>{" "}
              about Vales of the Humber Brampton by Trinity Point and have read
              the{" "}
              <Link
                href="/privacy-policy"
                className={`underline underline-offset-2 ${
                  dark ? "text-tp-cyan" : "text-tp-cyan-deep"
                }`}
              >
                Privacy Policy
              </Link>
              . *
            </span>
          </label>

          {!compact && (
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed">
              <input
                type="checkbox"
                name="smsConsent"
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  dark ? "accent-tp-cyan" : "accent-tp-cyan-deep"
                }`}
              />
              <span className={dark ? "text-white/70" : "text-tp-muted"}>
                Optional: Also send me SMS release-day alerts for Vales of the
                Humber.
              </span>
            </label>
          )}
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-none border border-red-400/50 bg-red-950/60 px-3 py-2 text-xs text-red-100"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-none bg-tp-cyan px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase transition-colors hover:bg-tp-cyan-hover disabled:opacity-60"
        >
          <span>
            {status === "sending"
              ? "Sending…"
              : requestedResource
                ? "Send my request"
                : "Register for VIP Floor Plans & Pricing"}
          </span>
          <span aria-hidden="true">↗</span>
        </button>

        <p
          className={`text-[11px] leading-relaxed ${
            dark ? "text-white/60" : "text-tp-muted"
          }`}
        >
          Independent brokerage registration via {CONTACT.team} (
          {CONTACT.brokerage}). Connected to Team Arora’s shared pre-construction
          intake; not Trinity Point’s official form and no property reservation.
        </p>
      </div>
    </form>
  );
}
