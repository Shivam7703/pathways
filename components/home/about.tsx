import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaComments,
  FaUniversity,
  FaPassport,
  FaPlaneDeparture,
  FaShieldAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import { about } from "@/assets";

const PHONE_NUMBER = "+919560884740";

/* Yaha se text badal sakte ho */
const STEPS: { icon: IconType; title: string; text: string }[] = [
  {
    icon: FaComments,
    title: "Free counselling",
    text: "We start with your NEET score, budget and goals, and only then suggest options.",
  },
  {
    icon: FaUniversity,
    title: "University shortlist",
    text: "Compare NMC-recognised universities on fees, location, eligibility and living costs.",
  },
  {
    icon: FaPassport,
    title: "Application and visa",
    text: "Documents, admission letter and visa guidance handled with you, step by step.",
  },
  {
    icon: FaPlaneDeparture,
    title: "Travel and settling in",
    text: "Pre-departure help, and someone to call after you land.",
  },
];



function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F6F8FB] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-4 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* ============ LEFT: visual ============ */}
        <div className="relative lg:col-span-5">
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border-2 border-white shadow-[0_20px_40px_-20px_rgba(10,35,66,0.85)]">
           <div className="absolute w-full h-1/2 bottom-0 bg-linear-to-t from-black/80 to-transparent z-1" />
              <Image
                src={about}
                alt="Skyward Pathways counsellors with students"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
           
                <p className="absolute bottom-9 z-2 left-8 right-8 text-2xl font-black! text-white sm:text-4xl leading-px capitalize ">
                  Your path, planned with you, quod.
                </p>
          </div>

          <div className="absolute -bottom-6 z-3 right-4 flex items-center gap-3 rounded-xl border border-[#0A2342]/10 bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(10,35,66,0.35)] lg:-right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3F6FA] text-[#B8893B]">
              <FaShieldAlt />
            </span>
            <p className="text-[13px] font-semibold leading-snug text-[#0A2342]">
              Verified admission
              <br />
              and visa guidance
            </p>
          </div>
        </div>

        {/* ============ RIGHT: story + process ============ */}
        <div className="lg:col-span-7 lg:pl-6">
          <h2
            id="about-heading"
            className="max-w-[22ch] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0A2342] sm:text-4xl lg:text-[2.6rem]"
          >
            About Skyward Pathways
          </h2>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-slate-600">
            Choosing where to study medicine is one of the biggest decisions a
            family makes. We are an education consultancy that helps Indian
            students find a place at NMC-recognised universities abroad, with
            honest advice on fees, eligibility and what life there is really
            like.
          </p>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-slate-600">
            You get one counsellor to talk to from your first question to your
            first day on campus, so nothing is lost between admission, visa and
            travel.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-[#0A2342]">
            How we work with you
          </h3>

          <ol className="relative mt-5 space-y-6">
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-5 top-5 border-l border-dashed border-[#B8893B]/60"
            />
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="relative flex gap-4">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B8893B]/50 bg-white text-[15px] text-[#0A2342]">
                  <Icon />
                </span>
                <div className="pt-0.5">
                  <h4 className="text-[15px] font-semibold text-[#0A2342]">
                    {title}
                  </h4>
                  <p className="mt-1 max-w-[52ch] text-[14.5px] leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#book-counselling"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#0A2342] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#0876CE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]"
            >
              Book free counselling
              <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0A2342]/20 bg-white px-5 py-3 text-[14px] font-semibold text-[#0A2342] transition hover:border-[#0A2342]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]"
            >
              <FaPhoneAlt className="text-[12px] text-[#B8893B]" />
              Call us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;