"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NewsletterProps {
  title?: string;
  description?: string;
  placeholder?: string;
  buttonLabel?: string;
  actionUrl?: string;
  onSubscribe?: (email: string) => void | Promise<void>;
  className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Newsletter = ({
  title = "Stay Update with Exclusive Offers",
  description = "Save big this Black Friday with unbeatable deals on tech, home essentials, fashion, and more! Limited stock.",
  placeholder = "Enter Your Email",
  buttonLabel = "Subscribe",
  actionUrl = "/api/newsletter",
  onSubscribe,
  className,
}: NewsletterProps) => {
  const uid = useId();
  const headingId = `${uid}-heading`;
  const emailId = `${uid}-email`;
  const statusId = `${uid}-status`;

  const inputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "subscribed">(
    "idle"
  );

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Please enter your email address.";
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Please enter a valid email address, such as name@example.com.";
    }
    return null;
  };

  const handleChange = (nextValue: string) => {
    setEmail(nextValue);
    if (status === "subscribed") {
      setStatus("idle");
    }
    // Clear existing error immediately once input becomes valid (non-intrusive timing)
    if (errorMessage && validateEmail(nextValue) === null) {
      setErrorMessage(null);
    }
  };

  const handleBlur = () => {
    if (email.trim().length > 0) {
      setErrorMessage(validateEmail(email));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateEmail(email);
    if (validationError) {
      setErrorMessage(validationError);
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    setStatus("submitting");
    try {
      await onSubscribe?.(email.trim());
      setStatus("subscribed");
      setEmail("");
    } catch {
      setStatus("idle");
      setErrorMessage("Something went wrong. Please try again.");
      inputRef.current?.focus();
    }
  };

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#ECECEC] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 pt-2 pb-12 sm:px-6 md:pt-4 md:pb-16 lg:px-10 lg:pb-20">
        <div className="relative overflow-hidden rounded-[22px] border border-white/95 shadow-[0_2px_14px_rgba(0,0,0,0.03)] md:rounded-[28px]">
          {/* Background artwork with portrait on right */}
          <Image
            src="/newsletter-bg-image.png"
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1360px) calc(100vw - 5rem), 1280px"
            className="pointer-events-none object-cover object-left select-none md:object-right"
          />

          {/* Subtle readability wash on mobile/narrow tablets so text stays crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/45 to-white/20 md:from-white/45 md:via-white/15 md:to-transparent lg:bg-none"
          />

          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12 lg:px-16 lg:py-16 xl:py-20">
            <div className="max-w-[540px] md:max-w-[58%] lg:max-w-[520px]">
              <h2
                id={headingId}
                className="text-[1.625rem] leading-[1.18] font-bold tracking-[-0.02em] text-balance text-[#0E0E0E] sm:text-[2rem] lg:text-[2.5rem]"
              >
                {title}
              </h2>

              <p className="mt-3 max-w-[440px] text-[0.875rem] leading-[1.6] text-pretty text-[#4A4A4A] sm:mt-4 sm:text-[0.9375rem]">
                {description}
              </p>

              <form
                aria-labelledby={headingId}
                action={actionUrl}
                method="POST"
                noValidate
                onSubmit={handleSubmit}
                className="mt-6 lg:mt-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                  <div className="min-w-0 flex-1">
                    <label htmlFor={emailId} className="sr-only">
                      Email address
                    </label>
                    <input
                      ref={inputRef}
                      id={emailId}
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => handleChange(e.target.value)}
                      onBlur={handleBlur}
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="done"
                      aria-invalid={errorMessage ? "true" : undefined}
                      aria-describedby={
                        errorMessage || status === "subscribed"
                          ? statusId
                          : undefined
                      }
                      placeholder={placeholder}
                      className={cn(
                        "min-h-12 w-full rounded-full border bg-white px-6 py-3 text-base text-[#1A1A1A] shadow-[0_2px_10px_rgba(0,0,0,0.04)] placeholder:text-[#767676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] [@media(pointer:coarse)]:min-h-[52px]",
                        errorMessage
                          ? "border-[#DC2626]"
                          : "border-[#D8D8D8] hover:border-[#BDBDBD]"
                      )}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-[#7349E8] px-8 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-[0_6px_20px_rgba(115,73,232,0.30)] transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-75 motion-safe:active:scale-[0.98] sm:w-auto [@media(pointer:coarse)]:min-h-[52px] cursor-pointer"
                  >
                    {status === "submitting" ? "Subscribing..." : buttonLabel}
                  </button>
                </div>

                {/* Accessible polite feedback region for error / success confirmation */}
                <div
                  id={statusId}
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 min-h-5"
                >
                  {errorMessage && (
                    <p className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[#B91C1C]">
                      <AlertCircle
                        aria-hidden="true"
                        className="size-4 shrink-0"
                        strokeWidth={2}
                      />
                      <span>{errorMessage}</span>
                    </p>
                  )}

                  {!errorMessage && status === "subscribed" && (
                    <p className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[#15803D]">
                      <CheckCircle2
                        aria-hidden="true"
                        className="size-4 shrink-0"
                        strokeWidth={2}
                      />
                      <span>
                        Thanks for subscribing! Exclusive offers are on the way.
                      </span>
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

