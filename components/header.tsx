"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationMenu } from "@/data/homedata";
import { logo } from "@/assets";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaGraduationCap,
  FaShieldAlt,
} from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";

interface NavItem {
  id: number;
  label: string;
  href: string;
  type?: string;
  subNav?: NavItem[];
}

const primaryMenu = navigationMenu.primaryMenu as NavItem[];
const secondaryMenu = navigationMenu.secondaryMenu as NavItem[];

const PHONE_NUMBER = "+919560884740";
const WHATSAPP_NUMBER = "919560884740";
const EMAIL = "info@skywardpathways.com"; // <- apni asli email id yaha likho

// Top bar marquee: yaha ki lines badal kar latest updates change karo
const UPDATES = [
  "Admissions open for 2026 intake",
  "Limited seats at NMC-recognised universities",
  "Free counselling and eligibility check for NEET qualified students",
  "Scholarship options available at selected universities",
  "Fee breakdown and visa guidance shared before you apply",
];

/*
  Palette (taken from the logo)
  ink   #0A2342  wordmark navy: text, buttons, dark panels
  deep  #061A33  top bar and mega-menu panel
  blue  #0876CE  hover and focus accent
  gold  #B8893B  one thin accent: Pay Now button, small details
  red   #B91C2C  programs bar
*/
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]";

const FOCUS_LIGHT =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePrimary, setMobilePrimary] = useState<number | null>(null);
  const [mobileSecondary, setMobileSecondary] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [headerBottom, setHeaderBottom] = useState(0);

  const isActive = (href: string) => {
    if (!href || href.startsWith("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  // Hysteresis + rAF scroll so top bar folds smoothly without 50px bounce
  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        setIsScrolled((prev) => {
          if (!prev && y > 80) return true;
          if (prev && y < 20) return false;
          return prev;
        });
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock page scroll and measure where the drawer should start
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen && headerRef.current) {
      setHeaderBottom(headerRef.current.getBoundingClientRect().bottom);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Close after navigating
  useEffect(() => {
    setMobileOpen(false);
    setMobilePrimary(null);
    setMobileSecondary(null);
  }, [pathname]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobilePrimary(null);
    setMobileSecondary(null);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full transform-gpu will-change-transform"
    >
      {/* ================= TOP BAR ================= */}
      <style>{`
        @keyframes sp-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .sp-marquee { animation: sp-marquee 45s linear infinite; will-change: transform; }
        .sp-marquee:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .sp-marquee { animation: none; } }
      `}</style>
      <div
        className={`grid bg-[#061A33] text-white transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isScrolled
            ? "pointer-events-none grid-rows-[0fr] opacity-0"
            : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-2 text-[12.5px] text-white lg:px-8">
            {/* Latest updates marquee */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex shrink-0 items-center gap-2 rounded-md bg-white/15 px-2.5 py-1 font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B26A]" />
                <span className="hidden sm:inline">Latest updates</span>
                <span className="sm:hidden">Updates</span>
              </span>

              <div
                className="min-w-0 flex-1 overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent, #000 20px, #000 calc(100% - 20px), transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, #000 20px, #000 calc(100% - 20px), transparent)",
                }}
              >
                <div className="sp-marquee flex w-max items-center whitespace-nowrap">
                  {[0, 1].map((copy) => (
                    <ul
                      key={copy}
                      aria-hidden={copy === 1}
                      className="flex shrink-0 items-center"
                    >
                      {UPDATES.map((text) => (
                        <li key={text} className="flex items-center">
                          <span className="px-5 font-medium text-white">
                            {text}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#D9B26A]" />
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="flex shrink-0 items-center gap-3 font-medium text-white lg:gap-0">
              <a
                href={`mailto:${EMAIL}`}
                className={`hidden items-center gap-1.5 transition hover:text-[#D9B26A] lg:flex lg:pr-4 ${FOCUS_LIGHT}`}
              >
                <FaEnvelope className="text-[11px] text-[#D9B26A]" />
                {EMAIL}
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className={`flex items-center gap-1.5 transition hover:text-[#D9B26A] lg:border-l lg:border-white/25 lg:px-4 ${FOCUS_LIGHT}`}
              >
                <FaPhoneAlt className="text-[10px] text-[#D9B26A]" />
                <span className="hidden md:inline">{PHONE_NUMBER}</span>
                <span className="md:hidden">Call</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={`flex items-center gap-1.5 border-l border-white/25 pl-3 transition hover:text-[#D9B26A] lg:pl-4 ${FOCUS_LIGHT}`}
              >
                <FaWhatsapp className="text-sm text-emerald-400" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN BAR ================= */}
      <div
        className={`relative z-30 border-b border-[#0A2342]/10 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-3 lg:px-8">
          <Link
            href="/"
            onClick={closeMobile}
            aria-label="Skyward Pathways home"
            className={`shrink-0 rounded-md transition-opacity hover:opacity-80 ${FOCUS}`}
          >
            <Image
              src={logo}
              alt="Skyward Pathways"
              width={230}
              height={75}
              priority
              className="h-auto w-[140px] object-contain sm:w-[168px] lg:w-[190px]"
            />
          </Link>

          {/* Desktop primary nav */}
          <nav aria-label="Primary" className="hidden items-center xl:flex">
            {primaryMenu.map((item) => {
              if (item.type === "popup") {
                return (
                  <Link
                    key={item.id}
                    href="/payment"
                    className={`ml-4 inline-flex items-center rounded-lg border border-[#B8893B]/60 px-3.5 py-2 text-[13px] font-semibold text-[#0A2342] transition hover:border-[#B8893B] hover:bg-[#B8893B] hover:text-white ${FOCUS}`}
                  >
                    Pay Now
                  </Link>
                );
              }

              const active = isActive(item.href);

              return (
                <div key={item.id} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2.5 text-[13.5px] font-medium transition-colors hover:text-[#0876CE] ${
                      active ? "text-[#0A2342]" : "text-[#0A2342]/80"
                    } ${FOCUS}`}
                  >
                    {item.label}
                    {item.subNav && (
                      <FaChevronDown className="text-[9px] text-[#0A2342]/40 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                    )}
                    <span
                      className={`absolute inset-x-3.5 bottom-1 h-px origin-left bg-[#B8893B] transition-transform duration-200 group-hover:scale-x-100 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>

                  {item.subNav && (
                    <div className="invisible absolute left-0 top-full z-50 w-64 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="rounded-xl border border-[#0A2342]/10 bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(10,35,66,0.3)]">
                        {item.subNav.map((sub) => (
                          <Link
                            key={sub.id}
                            href={sub.href}
                            className={`group/item flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] text-[#0A2342]/80 transition hover:bg-[#F3F6FA] hover:text-[#0876CE] ${FOCUS}`}
                          >
                            {sub.label}
                            <HiOutlineArrowRight className="text-sm opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 xl:block">
            <Link
              href="#book-counselling"
              className={`group inline-flex items-center gap-2 rounded-lg bg-[#0A2342] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#0876CE] ${FOCUS}`}
            >
              Free counselling
              <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border border-[#0A2342]/15 text-lg text-[#0A2342] transition hover:bg-[#F3F6FA] xl:hidden ${FOCUS}`}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ================= PROGRAMS BAR (DESKTOP) ================= */}
      <div className="pointer-events-none relative z-20 hidden justify-center -mb-12 xl:flex">
        <nav
          aria-label="Programs"
          className="pointer-events-auto relative flex w-max items-stretch px-9"
        >
          {/* Red slanted shape: wide at the top, \ on the left and / on the right */}
          <div
            aria-hidden="true"
            className="absolute -bottom-0.5 inset-0 drop-shadow-[0_10px_14px_rgba(10,35,66,0.25)]"
          >
            <div
              className="h-full w-full bg-[#B91C2C]"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, calc(100% - 28px) 100%, 28px 100%)",
              }}
            />
          </div>

          {secondaryMenu.map((item) => {
            const active = isActive(item.href);
            return (
              <div key={item.id} className="group flex">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-2 whitespace-nowrap px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 ${FOCUS_LIGHT}`}
                >
                  {item.label}
                  {item.subNav && (
                    <FaChevronDown className="text-[9px] text-white/70 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  )}
                  <span
                    className={`absolute inset-x-4 bottom-1.5 h-[2px] origin-left bg-white transition-transform duration-200 group-hover:scale-x-100 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>

                {/* Mega menu, centred under the bar */}
                {item.subNav && (
                  <div className="invisible absolute left-1/2 top-full z-50 w-[min(960px,92vw)] -translate-x-1/2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="grid grid-cols-12 overflow-hidden rounded-b-2xl border border-t-2 border-[#0A2342]/10 border-t-[#B91C2C] bg-white shadow-[0_32px_64px_-24px_rgba(10,35,66,0.35)]">
                      <div className="col-span-8 p-7">
                        <div className="mb-4 flex items-center justify-between border-b border-[#0A2342]/10 pb-4">
                          <div>
                            <h3 className="text-[17px] font-semibold text-[#0A2342]">
                              {item.label}
                            </h3>
                            <p className="mt-0.5 text-[12.5px] text-slate-500">
                              Accredited universities and how to get admitted
                            </p>
                          </div>
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3F6FA] text-lg text-[#0876CE]">
                            <FaGraduationCap />
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                          {item.subNav.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.href}
                              className={`group/link flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] text-[#0A2342]/85 transition hover:bg-[#F3F6FA] hover:text-[#0876CE] ${FOCUS}`}
                            >
                              <span className="truncate">{sub.label}</span>
                              <HiOutlineArrowRight className="shrink-0 text-sm opacity-0 transition group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                            </Link>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#0A2342]/10 pt-4">
                          <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500">
                            <FaShieldAlt className="text-[#B8893B]" />
                            Verified admission and visa guidance
                          </span>
                          <Link
                            href={item.href}
                            className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A2342] transition hover:text-[#0876CE] ${FOCUS}`}
                          >
                            View all {item.label}
                            <HiOutlineArrowRight />
                          </Link>
                        </div>
                      </div>

                      <div className="col-span-4 flex flex-col justify-between bg-[#061A33] p-7 text-white">
                        <div>
                          <p className="text-[12px] font-medium text-[#D9B26A]">
                            Intake 2026
                          </p>
                          <h4 className="mt-2 text-lg font-semibold leading-snug">
                            Not sure which {item.label.toLowerCase()} fits you?
                          </h4>
                          <p className="mt-2 text-[12.5px] leading-relaxed text-slate-300">
                            Talk to a senior counsellor about fees, eligibility
                            and scholarships.
                          </p>
                        </div>
                        <Link
                          href="#book-counselling"
                          className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0A2342] transition hover:bg-[#D9B26A] ${FOCUS}`}
                        >
                          Book a free session
                          <HiOutlineArrowRight />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* ================= MOBILE DRAWER ================= */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 xl:hidden"
          style={{ top: headerBottom }}
        >
          <div
            onClick={closeMobile}
            aria-hidden="true"
            className="absolute inset-0 bg-[#061A33]/50 backdrop-blur-[2px]"
          />

          <div className="relative flex max-h-full flex-col border-t border-[#0A2342]/10 bg-white shadow-2xl">
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-0.5">
                {primaryMenu.map((item) => {
                  if (item.type === "popup") {
                    return (
                      <Link
                        key={item.id}
                        href="/payment"
                        onClick={closeMobile}
                        className="my-3 block rounded-lg border border-[#B8893B]/60 px-3 py-3 text-center text-sm font-semibold text-[#0A2342]"
                      >
                        Pay Now
                      </Link>
                    );
                  }

                  if (!item.subNav) {
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={closeMobile}
                        className={`block rounded-lg px-3 py-3 text-[15px] font-medium transition hover:bg-[#F3F6FA] ${
                          isActive(item.href)
                            ? "text-[#0876CE]"
                            : "text-[#0A2342]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  const open = mobilePrimary === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setMobilePrimary(open ? null : item.id)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium text-[#0A2342] transition hover:bg-[#F3F6FA]"
                      >
                        {item.label}
                        <FaChevronDown
                          className={`text-[11px] transition-transform duration-200 ${
                            open ? "rotate-180 text-[#0876CE]" : "text-slate-400"
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                          open
                            ? "visible grid-rows-[1fr]"
                            : "invisible grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="ml-3 space-y-0.5 border-l border-[#B8893B]/50 py-1 pl-3">
                            {item.subNav.map((sub) => (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                onClick={closeMobile}
                                className="block rounded-lg px-3 py-2.5 text-[13.5px] text-slate-600 transition hover:bg-[#F3F6FA] hover:text-[#0876CE]"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#0A2342]/10 pt-4">
                <p className="mb-1 px-3 text-[12px] font-medium text-slate-500">
                  Programs
                </p>
                <div className="space-y-0.5">
                  {secondaryMenu.map((item) => {
                    if (!item.subNav) {
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={closeMobile}
                          className="block rounded-lg px-3 py-3 text-[15px] font-semibold text-[#0A2342] transition hover:bg-[#F3F6FA]"
                        >
                          {item.label}
                        </Link>
                      );
                    }

                    const open = mobileSecondary === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() =>
                            setMobileSecondary(open ? null : item.id)
                          }
                          className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-semibold text-[#0A2342] transition hover:bg-[#F3F6FA]"
                        >
                          {item.label}
                          <FaChevronDown
                            className={`text-[11px] transition-transform duration-200 ${
                              open
                                ? "rotate-180 text-[#0876CE]"
                                : "text-slate-400"
                            }`}
                          />
                        </button>
                        <div
                          className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                            open
                              ? "visible grid-rows-[1fr]"
                              : "invisible grid-rows-[0fr]"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="ml-3 space-y-0.5 border-l border-[#B8893B]/50 py-1 pl-3">
                              {item.subNav.map((sub) => (
                                <Link
                                  key={sub.id}
                                  href={sub.href}
                                  onClick={closeMobile}
                                  className="block rounded-lg px-3 py-2.5 text-[13.5px] text-slate-600 transition hover:bg-[#F3F6FA] hover:text-[#0876CE]"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#0A2342]/10 bg-[#F6F8FB] p-4">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#0A2342] py-3 text-[13px] font-semibold text-white"
                >
                  <FaPhoneAlt className="text-[11px]" />
                  Call now
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] py-3 text-[13px] font-semibold text-white"
                >
                  <FaWhatsapp className="text-sm" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-[#0A2342]/20 bg-white py-3 text-[13px] font-semibold text-[#0A2342]"
                >
                  <FaEnvelope className="text-[#0876CE]" />
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;