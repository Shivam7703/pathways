"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlinePresentationChartBar,
  HiOutlineUsers,
  HiOutlineBadgeCheck,
  HiOutlineMap,
  HiOutlineOfficeBuilding,
  HiOutlineGlobeAlt,
} from "react-icons/hi";

/* Yaha numbers, labels aur icons badal sakte ho */
const STATS: {
  icon: IconType;
  value: number;
  suffix?: string;
  label: string;
}[] = [
  { icon: HiOutlinePresentationChartBar, value: 2500, suffix: "+", label: "Exhibitors" },
  { icon: HiOutlineUsers, value: 45000, suffix: "+", label: "Visitors" },
  { icon: HiOutlineBadgeCheck, value: 1500, suffix: "+", label: "Hosted & VIP Buyers" },
  { icon: HiOutlineMap, value: 37000, suffix: "+", label: "Gross Sqm" },
  { icon: HiOutlineOfficeBuilding, value: 28, label: "State Tourism Boards" },
  { icon: HiOutlineGlobeAlt, value: 60, suffix: "+", label: "Countries" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function CountUp({ end }: { end: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(end);
      return;
    }
    const controls = animate(mv, end, { duration: 1.8, ease: EASE });
    return () => controls.stop();
  }, [inView, reduce, end, mv]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {rounded}
    </motion.span>
  );
}

function Stats() {
  return (
    <section
      aria-label="Key Event Statistics"
      className="bg-white pt-8 lg:pt-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5"
        >
          {STATS.map(({ icon: Icon, value, suffix, label }) => (
            <motion.li
              key={label}
              variants={card}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col items-center rounded-xl border border-neutral-200/80 bg-[#EBEBEB] px-3 py-6 text-center shadow-[0_2px_6px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_10px_20px_-8px_rgba(0,0,0,0.12)] sm:px-4 sm:py-7"
            >
              {/* Icon */}
              <span
                aria-hidden="true"
                className="mb-3 flex h-12 w-12 items-center justify-center text-[44px] text-black sm:h-14 sm:w-14 sm:text-[50px]"
              >
                <Icon />
              </span>

              {/* Number + Suffix */}
              <p
                className="flex items-baseline justify-center text-[28px] font-bold leading-none tracking-tight text-[#C81E1E] sm:text-[32px]"
                aria-label={`${value}${suffix ?? ""}`}
              >
                <CountUp end={value} />
                {suffix && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 text-[20px] font-bold sm:text-[22px]"
                  >
                    {suffix}
                  </span>
                )}
              </p>

              {/* Label */}
              <p className="mt-2.5 text-[14px] font-medium leading-snug text-neutral-800 sm:text-[15px]">
                {label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default Stats;