"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { LuAward, LuClipboardCheck, LuLandmark } from "react-icons/lu";

const items = [
  {
    title: "Scholarship guidance",
    text: "Find scholarships that match your course, country and marks.",
    points: ["Shortlist of options", "Deadlines to track", "Help with the application"],
    icon: LuAward,
  },
  {
    title: "Eligibility information",
    text: "Know what you qualify for before you apply.",
    points: ["Academic requirements", "Family income criteria", "Documents you need"],
    icon: LuClipboardCheck,
  },
  {
    title: "Education loan assistance",
    text: "Understand your loan options and prepare your file for the lender.",
    points: ["Compare lenders", "Collateral and co-applicant rules", "Document checklist"],
    icon: LuLandmark,
  },
];

export default function Scholarship() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="scholarship" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="scholarship" className="text-3xl font-bold text-[#0b2344] lg:text-4xl">
          Scholarship and financial assistance
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-slate-600">
          Plan how you will pay for your studies before you commit to a university.
        </p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-3"
        >
          {items.map(({ title, text, points, icon: Icon }) => (
            <div key={title} className="bg-[#0b2344] p-8 text-white">
              <Icon aria-hidden="true" className="size-8 text-[#e0b45c]" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{text}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm marker:text-[#e0b45c]">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Scholarships and loans depend on the rules of the provider or lender, so approval is not guaranteed.
          </p>
          <Link
            href="/contact"
            className="shrink-0 rounded-lg bg-[#b91c2e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#971624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c2e]"
          >
            Check your eligibility
          </Link>
        </div>
      </div>
    </section>
  );
}