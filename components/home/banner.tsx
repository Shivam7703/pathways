"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { Autoplay, EffectFade, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import {
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import { banner } from "@/assets";

/* ------------------------------------------------------------------ */
/*  Content: yaha se text, links aur countries badalo                  */
/* ------------------------------------------------------------------ */

type Chip = { label: string; href: string; flag?: string }; // flag = 2-letter country code

type Slide = {
  id: string;
  interest: string;
  title: string;
  text: string;
  chips: Chip[];
  cta: { label: string; href: string };
  selectLabel: string;
  // Optional: apni photo lagani ho to import karke yaha do (e.g. image: bannerMbbs)
  image?: StaticImageData | string;
};

const SLIDES: Slide[] = [
  {
    id: "mbbs-abroad",
    interest: "MBBS Abroad",
    title: "Study MBBS abroad at NMC-recognised universities",
    text: "Get clear fee details, seat availability and visa support from counsellors who stay with you from application to arrival.",
    chips: [
      { label: "Russia", href: "/mbbs-in-russia", flag: "ru" },
      { label: "Georgia", href: "/mbbs-in-georgia", flag: "ge" },
      { label: "Kazakhstan", href: "/mbbs-in-kazakhstan", flag: "kz" },
      { label: "Uzbekistan", href: "/mbbs-in-uzbekistan", flag: "uz" },
      { label: "Kyrgyzstan", href: "/mbbs-in-kyrgyzstan", flag: "kg" },
      { label: "China", href: "/mbbs-in-china", flag: "cn" },
      { label: "Nepal", href: "/mbbs-in-nepal", flag: "np" },
      { label: "Bangladesh", href: "/mbbs-in-bangladesh", flag: "bd" },
    ],
    cta: { label: "Explore MBBS abroad", href: "/study-mbbs-abroad" },
    selectLabel: "Country you are interested in",
  },
  {
    id: "study-abroad",
    interest: "Study Abroad",
    title: "Plan your degree in the UK, Canada, Australia and beyond",
    text: "Pick the right course and university, prepare your SOP and documents, and apply for your visa with step-by-step help.",
    chips: [
      { label: "Canada", href: "/study-in-canada", flag: "ca" },
      { label: "UK", href: "/study-in-uk", flag: "gb" },
      { label: "Australia", href: "/study-in-australia", flag: "au" },
      { label: "USA", href: "/study-in-usa", flag: "us" },
      { label: "Ireland", href: "/study-in-ireland", flag: "ie" },
      { label: "Germany", href: "/study-in-germany", flag: "de" },
      { label: "New Zealand", href: "/study-in-new-zealand", flag: "nz" },
      { label: "Italy", href: "/study-in-italy", flag: "it" },
    ],
    cta: { label: "Explore study abroad", href: "/study-abroad" },
    selectLabel: "Country you are interested in",
  },
  {
    id: "mbbs-india",
    interest: "MBBS in India",
    title: "Find the medical college your NEET rank can take you to",
    text: "State-wise college lists, cutoffs and seat matrices explained simply, with help at every counselling round.",
    chips: [
      { label: "Uttar Pradesh", href: "/uttar-pradesh-neet-ug-counselling" },
      { label: "Maharashtra", href: "/maharashtra-neet-ug-counselling" },
      { label: "Rajasthan", href: "/rajasthan-neet-ug-counselling" },
      { label: "Karnataka", href: "/karnataka-neet-ug-counselling" },
      { label: "Gujarat", href: "/gujarat-neet-ug-counselling" },
      { label: "Delhi", href: "/delhi-neet-ug-counselling" },
      { label: "Bihar", href: "/bihar-neet-ug-counselling" },
      { label: "Kerala", href: "/kerala-neet-ug-counselling" },
    ],
    cta: { label: "Explore MBBS in India", href: "/mbbs-in-india" },
    selectLabel: "Your state",
  },
];

const AUTOPLAY_MS = 6500;

/* ------------------------------------------------------------------ */
/*  Form helpers                                                       */
/* ------------------------------------------------------------------ */

export interface EnquiryData {
  name: string;
  email: string;
  mobile: string;
  destination: string;
  interest: string;
}

interface BannerProps {
  /** Form submit hone par call hota hai. Yaha apni API / CRM call lagao. */
  onSubmit?: (data: EnquiryData) => Promise<void> | void;
}

const inputCls =
  "h-11 w-full rounded-lg border border-[#0A2342]/15 bg-white px-3.5 text-[14px] text-[#0A2342] placeholder:text-slate-400 transition focus:border-[#0876CE] focus:outline-none focus:ring-2 focus:ring-[#0876CE]/25 aria-[invalid=true]:border-[#B91C2C]";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[12.5px] font-medium text-[#0A2342]"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[12px] text-[#B91C2C]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Banner (Swiper JS)                                                 */
/* ------------------------------------------------------------------ */

function Banner({ onSubmit }: BannerProps) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [formFocused, setFormFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const paused = hovering || formFocused || prefersReducedMotion;

  const [values, setValues] = useState({
    name: "",
    email: "",
    mobile: "",
    destination: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  const slide = SLIDES[active];
  const options = slide.chips.map((c) => c.label);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Sync Swiper autoplay with hover / form focus / reduced-motion
  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;
    if (paused) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }
  }, [paused]);

  // Slide badalne par agar chuna hua country list mein nahi hai to hata do
  useEffect(() => {
    setValues((v) =>
      v.destination && !options.includes(v.destination)
        ? { ...v, destination: "" }
        : v
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const go = (i: number) => {
    const target = (i + SLIDES.length) % SLIDES.length;
    setActive(target);
    swiperRef.current?.slideToLoop(target);
  };

  const set =
    (key: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      let v = e.target.value;
      if (key === "mobile") v = v.replace(/\D/g, "").slice(0, 10);
      setValues((prev) => ({ ...prev, [key]: v }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  const validate = () => {
    const e: Record<string, string> = {};
    if (values.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(values.mobile))
      e.mobile = "Enter a 10-digit mobile number.";
    if (!values.destination) e.destination = "Choose one option.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const data: EnquiryData = {
        name: values.name.trim(),
        email: values.email.trim(),
        mobile: values.mobile,
        destination: values.destination,
        interest: slide.interest,
      };
      if (onSubmit) await onSubmit(data);
      else console.info("Banner enquiry (onSubmit prop not set):", data);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      aria-label="Study abroad counselling"
      className="relative isolate overflow-hidden bg-[#061A33]/90  text-white"
    >
      <Image src={banner} alt="Banner" fill className="object-cover absolute opacity-30 -z-2" />
      {/* Optional photos, crossfading with the slides */}
      {SLIDES.map(
        (s, i) =>
          s.image && (
            <Image
              key={s.id}
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`-z-20 object-cover transition-opacity duration-700 ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          )
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,#061A33_30%,rgba(6,26,51,0.88)_60%,rgba(6,26,51,0.6))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_80%_at_88%_15%,rgba(8,118,206,0.28),transparent)]"
      />

      {/* The pathway: a dashed route rising to the upper right */}
      {/* <svg
        aria-hidden="true"
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <path
          d="M -40 600 C 280 590 520 330 820 240 S 1240 70 1500 30"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        <circle cx="820" cy="240" r="5" fill="#D9B26A" />
        <circle
          cx="820"
          cy="240"
          r="14"
          fill="none"
          stroke="#D9B26A"
          strokeOpacity="0.35"
        />
      </svg> */}

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 pb-14 pt-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16">
        {/* ============ LEFT: Swiper slides ============ */}
        <div
          className="min-w-0 lg:col-span-7"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <Swiper
            modules={[Autoplay, EffectFade, Keyboard]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop
            speed={550}
            keyboard={{ enabled: true }}
            autoplay={{
              delay: AUTOPLAY_MS,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActive(swiper.realIndex);
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Programs we help with"
          >
            {SLIDES.map((s, i) => {
              const Tag = (i === 0 ? "h1" : "h2") as "h1" | "h2";
              return (
                <SwiperSlide key={s.id}>
                  <Tag className="max-w-[18ch] text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-white sm:max-w-[22ch] sm:text-5xl lg:text-[3.35rem]">
                    {s.title}
                  </Tag>
                  <p className="mt-5 max-w-[56ch] text-[15.5px] leading-relaxed text-slate-200 sm:text-base">
                    {s.text}
                  </p>

                  <ul className="mt-7 flex max-w-[640px] flex-wrap gap-2.5">
                    {s.chips.map((c) => (
                      <li key={c.label}>
                        <Link
                          href={c.href}
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-white hover:text-[#0A2342] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {c.flag && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={`https://flagcdn.com/w20/${c.flag}.png`}
                              srcSet={`https://flagcdn.com/w40/${c.flag}.png 2x`}
                              width={20}
                              height={15}
                              alt=""
                              className="h-[15px] w-5 rounded-[2px] object-cover"
                            />
                          )}
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={s.cta.href}
                    className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-[#0A2342] transition hover:bg-[#D9B26A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {s.cta.label}
                    <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Controls */}
          <div className="mt-9 flex items-center gap-4">
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => go(active - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 text-xs text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => go(active + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 text-xs text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FaChevronRight />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show ${s.interest}`}
                  aria-current={i === active}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    i === active
                      ? "w-8 bg-[#D9B26A]"
                      : "w-3 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ============ RIGHT: counselling form ============ */}
        <div
          className="lg:col-span-5 lg:pl-4"
          onFocus={() => setFormFocused(true)}
          onBlur={() => setFormFocused(false)}
        >
          <div className="overflow-hidden rounded-2xl border-t-2 border-[#B91C2C] bg-white p-6 text-[#0A2342] shadow-[0_32px_64px_-24px_rgba(0,0,0,0.55)] sm:p-7">
            {status === "done" ? (
              <div className="py-8 text-center" role="status">
                <FaCheckCircle className="mx-auto text-4xl text-emerald-600" />
                <h2 className="mt-4 text-xl font-semibold">
                  Thanks, {values.name.trim().split(" ")[0]}
                </h2>
                <p className="mx-auto mt-2 max-w-[32ch] text-[14px] leading-relaxed text-slate-600">
                  We have your details. A counsellor will contact you on +91{" "}
                  {values.mobile} soon.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-semibold tracking-tight">
                  Talk to a counsellor
                </h2>
                <p className="mt-1 text-[13.5px] text-slate-600">
                  Free one-on-one session for {slide.interest.toLowerCase()}.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <Field id="bn-name" label="Full name" error={errors.name}>
                    <input
                      id="bn-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={set("name")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "bn-name-error" : undefined}
                      placeholder="As on your 10th marksheet"
                      className={inputCls}
                    />
                  </Field>

                  <Field id="bn-email" label="Email address" error={errors.email}>
                    <input
                      id="bn-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set("email")}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "bn-email-error" : undefined
                      }
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </Field>

                  <Field
                    id="bn-mobile"
                    label="Mobile number"
                    error={errors.mobile}
                  >
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-slate-500">
                        +91
                      </span>
                      <input
                        id="bn-mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        value={values.mobile}
                        onChange={set("mobile")}
                        aria-invalid={!!errors.mobile}
                        aria-describedby={
                          errors.mobile ? "bn-mobile-error" : undefined
                        }
                        placeholder="10-digit number"
                        className={`${inputCls} pl-12`}
                      />
                    </div>
                  </Field>

                  <Field
                    id="bn-destination"
                    label={slide.selectLabel}
                    error={errors.destination}
                  >
                    <div className="relative">
                      <select
                        id="bn-destination"
                        value={values.destination}
                        onChange={set("destination")}
                        aria-invalid={!!errors.destination}
                        aria-describedby={
                          errors.destination ? "bn-destination-error" : undefined
                        }
                        className={`${inputCls} appearance-none pr-10 ${
                          values.destination ? "" : "text-slate-400"
                        }`}
                      >
                        <option value="">Select</option>
                        {options.map((o) => (
                          <option key={o} value={o} className="text-[#0A2342]">
                            {o}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-400" />
                    </div>
                  </Field>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#B91C2C] text-[14.5px] font-semibold text-white transition hover:bg-[#9F1623] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C2C]"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : "Book free counselling"}
                  </button>

                  {status === "error" && (
                    <p role="alert" className="text-[13px] text-[#B91C2C]">
                      Something went wrong. Please try again or call us.
                    </p>
                  )}

                  <p className="text-center text-[12px] text-slate-500">
                    We use these details only to contact you about your enquiry.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;