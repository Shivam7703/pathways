"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import type { IconType } from "react-icons";
import {
  LuUserCheck,
  LuGlobe,
  LuFileText,
  LuGraduationCap,
  LuStamp,
  LuPlane,
} from "react-icons/lu";

type Step = readonly [title: string, description: string];

const steps: readonly Step[] = [
  ["Free profile assessment", "We review your marks, budget, goals and preferred intake."],
  ["Country and university selection", "Compare a shortlist on fees, location and entry requirements."],
  ["Application and documentation", "Prepare your documents and submit your applications."],
  ["Offer letter and scholarship", "Review your offer and apply for scholarships you qualify for."],
  ["Visa application guidance", "Get your visa file ready and prepare for any interview."],
  ["Pre-departure assistance", "Plan travel, accommodation, packing and your first days."],
];

const LAST = steps.length - 1;
const icons: readonly IconType[] = [
  LuUserCheck,
  LuGlobe,
  LuFileText,
  LuGraduationCap,
  LuStamp,
  LuPlane,
];
const colors: readonly string[] = [
  "#e0314b",
  "#b91c2e",
  "#8e1f45",
  "#5c2257",
  "#2f2a5e",
  "#0b2344",
];

// Half circle geometry (SVG units). Centre is at the bottom middle.
const point = (r: number, deg: number): [number, number] => [
  500 + r * Math.cos((deg * Math.PI) / 180),
  500 - r * Math.sin((deg * Math.PI) / 180),
];
const segment = (i: number): string => {
  const from = 180 - i * 30 - 1;
  const to = 180 - (i + 1) * 30 + 1;
  return `M${point(310, from)} A310 310 0 0 1 ${point(310, to)} L${point(252, to)} A252 252 0 0 0 ${point(252, from)} Z`;
};

// Mobile: the same ring turned 90 degrees clockwise (centre on the left edge).
const sidePoint = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r * Math.cos(a), -r * Math.sin(a)];
};

type HeaderVarStyle = CSSProperties & {
  "--header": string;
};

export default function StudyJourney() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number>(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80px", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v: number) => {
    setActive(Math.max(0, Math.min(LAST, Math.floor(v * steps.length))));
  });

  const [title, text] = steps[active];
  const sectionStyle: HeaderVarStyle = { "--header": "64px" };

  return (
    // Tall section: scrolling drives the pinned arc on all screens.
    <section
      ref={ref}
      aria-labelledby="journey"
      style={sectionStyle}
      className="relative bg-[#f5f7fb] h-[320svh] lg:[--header:80px]"
    >
      <div className="sticky top-(--header) flex h-[calc(100svh-var(--header))] flex-col justify-between  overflow-hidden px-4 py-4 lg:pt-20 lg:px-8">
        <h2 id="journey" className="w-full text-left text-3xl font-extrabold leading-tight text-[#0b2344] lg:text-center lg:text-5xl">
          Easy 6 steps to get admission
        </h2>
{/* <p className="md:hidden text-zinc-700">lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do dolor sit amet.</p> */}
        {/* Mobile and tablet: same pinned arc, rotated */}
        <div
          aria-hidden="true"
          className="relative -ml-4 mt-6 md:mt-12 aspect-1/2 h-[min(calc(100svh-190px),calc((100vw-8px)*2),720px)] shrink-0 self-start md:mx-auto md:self-center lg:hidden"
        >
          <svg viewBox="0 -325 325 650" className="block h-full w-full overflow-visible">
            {steps.map(([t], i) => {
              const Icon = icons[i];
              const mid = 165 - i * 30;
              const [x, y] = sidePoint(281, mid);
              const [dx, dy] = sidePoint(i === active ? 12 : 0, mid);
              const on = i <= active;
              return (
                <motion.g
                  key={t}
                  initial={false}
                  animate={{ x: dx, y: dy }}
                  transition={{ duration: reduce ? 0 : 0.3 }}
                >
                  {/* rotate(90) about the desktop centre, then move it to 0,0 */}
                  <path
                    d={segment(i)}
                    transform="rotate(90) translate(-500 -500)"
                    fill={on ? colors[i] : "#dfe3ec"}
                    className="transition-[fill] duration-300"
                  />
                  <Icon x={x - 16} y={y - 16} size={32} color={on ? "#fff" : "#8b93a7"} />
                </motion.g>
              );
            })}
          </svg>

          {/* Active step inside the half circle */}
          <div className="absolute left-0 top-1/2 w-[70%] -translate-y-1/2 pl-4 ">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-3xl font-extrabold  text-[#b91c2e]">0{active + 1}</p>
                <h3 className="mt-1 text-xl font-extrabold leading-snug text-[#0b2344]">{title}</h3>
                <p className="mt-2 text-base font-semibold leading-5 text-slate-900">{text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full list for screen readers, then the desktop arc */}
        <ol className="sr-only">
          {steps.map(([t, d]) => (
            <li key={t}>{t}: {d}</li>
          ))}
        </ol>
        <div aria-hidden="true" className="mt-8 hidden w-full flex-col items-center lg:flex">
          <div className="relative w-[min(100%,72rem,calc((100svh-220px)*2.8))]">
            {/* Active step: shown inside the arc */}
            <div className="absolute inset-x-[33%] bottom-[1%] flex justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-5xl font-extrabold text-[#b91c2e]">0{active + 1}</p>
                  <h3 className="mt-1 text-xl font-extrabold leading-snug xl:text-2xl text-[#0b2344]">{title}</h3>
                  <p className="mt-2 text-base font-semibold leading-6 text-slate-900 xl:text-base">{text} Lorem ipsum dolor sit amet.</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative">
              <svg viewBox="0 160 1000 345" className="block w-full">
                {steps.map(([t], i) => {
                  const Icon = icons[i];
                  const mid = 165 - i * 30;
                  const [x, y] = point(281, mid);
                  const [dx, dy] = point(i === active ? 12 : 0, mid);
                  const on = i <= active;
                  return (
                    <motion.g
                      key={t}
                      initial={false}
                      animate={{ x: dx - 500, y: dy - 500 }}
                      transition={{ duration: reduce ? 0 : 0.3 }}
                    >
                      <path
                        d={segment(i)}
                        fill={on ? colors[i] : "#dfe3ec"}
                        className="transition-[fill] duration-300"
                      />
                      <Icon x={x - 16} y={y - 16} size={32} color={on ? "#fff" : "#8b93a7"} />
                    </motion.g>
                  );
                })}
              </svg>

              {/* Titles around the arc (desktop only) */}
              {steps.map(([t], i) => {
                const mid = 165 - i * 30;
                const [x, y] = point(340, mid);
                return (
                  <p
                    key={t}
                    style={{ left: `${x / 10}%`, top: `${((y - 160) / 345) * 100}%` }}
                    className={`absolute w-40 -translate-y-1/2 text-base font-extrabold leading-snug transition-opacity duration-300 ${
                      mid > 90 ? "-translate-x-full text-right" : "text-left"
                    } ${i <= active ? "text-[#0b2344] opacity-100" : "text-slate-500 opacity-40"}`}
                  >
                    {t}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}