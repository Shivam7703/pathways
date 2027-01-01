"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineChatAlt2,
  HiOutlineSearchCircle,
  HiOutlinePencilAlt,
  HiOutlineClipboardCheck,
  HiOutlineIdentification,
  HiOutlineCurrencyRupee,
  HiOutlinePaperAirplane,
  HiOutlineHome,
  HiOutlineArrowRight,
} from "react-icons/hi";

/* Student journey ke order mein. Yaha text, icons aur services badal sakte ho. */
const SERVICES: { icon: IconType; title: string; text: string }[] = [
  {
    icon: HiOutlineChatAlt2,
    title: "Counselling and profile review",
    text: "We look at your NEET score, budget and goals before suggesting any country or university.",
  },
  {
    icon: HiOutlineSearchCircle,
    title: "University shortlisting",
    text: "A short, honest list compared on fees, recognition, location and living costs.",
  },
  {
    icon: HiOutlinePencilAlt,
    title: "Application and admission letter",
    text: "We prepare and submit your application and follow up until the admission letter arrives.",
  },
  {
    icon: HiOutlineClipboardCheck,
    title: "Documents and attestation",
    text: "A clear checklist for certificates, translations and attestations, checked before they go out.",
  },
  {
    icon: HiOutlineIdentification,
    title: "Visa assistance",
    text: "Step-by-step guidance on the visa file, appointment and interview preparation.",
  },
  {
    icon: HiOutlineCurrencyRupee,
    title: "Fees, loans and scholarships",
    text: "Fee planning, payment guidance and help understanding education loan and scholarship options.",
  },
  {
    icon: HiOutlinePaperAirplane,
    title: "Travel and pre-departure",
    text: "Ticketing support and a briefing on what to pack, carry and expect before you fly.",
  },
  {
    icon: HiOutlineHome,
    title: "Accommodation and settling in",
    text: "Help with hostel or housing, and a contact you can call after you land.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-8 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2
            id="services-heading"
            className="max-w-[18ch] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0A2342] sm:text-4xl lg:text-[2.6rem]"
          >
            Our services, from first call to first day
          </h2>
          <p className="max-w-[48ch] text-[16px] leading-relaxed text-slate-600">
            Eight steps cover the whole journey, so you are never left to figure
            out the next one on your own.
          </p>
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {SERVICES.map(({ icon: Icon, title, text }, i) => {
  const n = String(i + 1).padStart(2, "0");
  return (
    <motion.li
      key={title}
      variants={card}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      style={{
        clipPath:
          "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%)",
      }}
      className="group relative flex flex-col justify-between bg-[#eef4fd] p-8 transition-colors duration-300 shadow-black/50 shadow-lg hover:bg-[#0A2342]"
    >
      {/* Top-left accent strip */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-1/4 w-px bg-[#B91C2C] transition-all duration-300 group-hover:bg-[#fd5656]"
      />

      {/* Corner triangle notch indicator */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-10 w-10 bg-[#0A2342]/10 transition-colors duration-300 group-hover:bg-[#fd5656]"
      />

      <div>
        <div className="flex items-center justify-between">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl text-[#B91C2C] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#fd5656] group-hover:text-white"
          >
            <Icon />
          </span>

          <span className="text-[13px] font-bold tracking-widest text-[#B91C2C]/80 tabular-nums transition-colors duration-300 group-hover:text-[#fd5656]">
            {n} /
          </span>
        </div>

        <h3 className="mt-7 text-[19px] font-bold leading-snug tracking-tight text-[#0A2342] transition-colors duration-300 group-hover:text-white">
          {title}
        </h3>

        <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600 transition-colors duration-300 group-hover:text-slate-300">
          {text}
        </p>
      </div>
    </motion.li>
  );
})}
        </motion.ul>

        {/* closing call to action */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-10 flex flex-col max-sm:hidden items-start justify-between gap-5 rounded-2xl border border-[#0A2342]/10 bg-white px-6 py-6 sm:flex-row sm:items-center sm:px-8"
        >
          <p className="max-w-[52ch] text-[16px] font-medium leading-relaxed text-[#0A2342]">
            Not sure where you are in the journey? Tell us, and we will show you
            the next step.
          </p>
          <Link
            href="#book-counselling"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#B91C2C] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#9F1623] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C2C]"
          >
            Book free counselling
            <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;