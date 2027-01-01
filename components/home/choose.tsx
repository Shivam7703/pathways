"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineShieldCheck,
  HiOutlineCash,
  HiOutlineUserCircle,
  HiOutlineDocumentText,
  HiOutlineLightBulb,
  HiOutlineHeart,
  HiOutlineArrowRight,
} from "react-icons/hi";

/* Yaha reasons ka text aur icons badal sakte ho */
const REASONS: { icon: IconType; title: string; text: string }[] = [
  {
    icon: HiOutlineShieldCheck,
    title: "NMC-recognised universities",
    text: "We shortlist universities recognised by the NMC and explain what you will need to practise in India.",
  },
  {
    icon: HiOutlineCash,
    title: "Transparent fees",
    text: "A full cost breakdown up front: tuition, hostel, food and travel, with no surprises later.",
  },
  {
    icon: HiOutlineUserCircle,
    title: "One counsellor throughout",
    text: "One person to talk to, from your first call to the day you arrive on campus.",
  },
  {
    icon: HiOutlineDocumentText,
    title: "Documents and visa, handled",
    text: "We guide you through every form, attestation and visa step so nothing gets missed.",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Honest advice",
    text: "We match options to your NEET score and budget, and tell you when a university is not the right fit.",
  },
  {
    icon: HiOutlineHeart,
    title: "Support after you land",
    text: "Help settling in, and someone to call whenever you or your family need us.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="bg-[#F6F8FB] py-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-360 gap-12 px-4 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* ============ LEFT: heading ============ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:col-span-4"
        >
          <div className="lg:sticky lg:top-44">
            <h2
              id="why-heading"
              className="max-w-[14ch] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0A2342] sm:text-4xl lg:text-[2.6rem]"
            >
              Why choose Skyward Pathways?
            </h2>
            <span
              aria-hidden="true"
              className="mt-6 block h-px w-20 bg-gradient-to-r from-[#B91C2C] to-transparent"
            />
            <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-slate-600">
              Sending your child abroad is a big decision. Here is what you can
              expect from us at every step.
            </p>
            <Link
              href="#book-counselling"
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-[#0A2342] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#0876CE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]"
            >
              Book free counselling
              <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* ============ RIGHT: reasons ============ */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8"
        >
          {REASONS.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              variants={item}
              className="group relative border-t border-[#0A2342]/10 pb-10 pt-8"
            >
              {/* gold line that draws across on hover */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-[#B91C2C] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <div className="flex items-start justify-between">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0A2342]/15 bg-white text-2xl text-[#0A2342] transition-colors duration-300 group-hover:border-[#B91C2C] group-hover:bg-[#B91C2C] group-hover:text-white"
                >
                  <Icon />
                </span>
                <span
                  aria-hidden="true"
                  className="text-[13px] font-semibold tabular-nums tracking-wider text-[#B91C2C]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-[19px] font-semibold tracking-tight text-[#0A2342]">
                {title}
              </h3>
              <p className="mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-slate-600">
                {text}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default WhyChooseUs;