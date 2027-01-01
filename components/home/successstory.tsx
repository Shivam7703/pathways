"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  LuAward,
  LuGraduationCap,
  LuMapPin,
  LuQuote,
  LuSparkles,
  LuUser,
} from "react-icons/lu";

interface Story {
  id: number;
  name: string;
  initials: string;
  photo: string;
  quote: string;
  achievement: string;
  intake: string;
  university: string;
  destination: string;
  programType: "MBBS" | "Masters" | "Bachelors";
}

const stories: Story[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    initials: "AS",
    photo: "",
    quote:
      "From shortlisting affordable medical universities to sorting out apostille and visa paperwork, every stage felt structured and transparent. I landed my admission letter without a single missed deadline.",
    achievement: "MBBS Admission + 20% Tuition Grant",
    intake: "Autumn Intake",
    university: "Tbilisi State Medical University",
    destination: "Tbilisi, Georgia",
    programType: "MBBS",
  },
  {
    id: 2,
    name: "Meera Nair",
    initials: "MN",
    photo: "",
    quote:
      "They helped me position my SOP and academic profile for European engineering programs. My scholarship interview prep made all the difference during the final selection round.",
    achievement: "MSc Data Science • Merit Waiver",
    intake: "Winter Intake",
    university: "University of Tartu",
    destination: "Tartu, Estonia",
    programType: "Masters",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    initials: "RD",
    photo: "",
    quote:
      "I was unsure about balancing tuition fees and living costs in the UK. Their counselor gave me realistic options, reviewed my financial file line by line, and stayed with me until pre-departure.",
    achievement: "BEng Mechanical Engineering",
    intake: "September Intake",
    university: "University of Sheffield",
    destination: "Sheffield, United Kingdom",
    programType: "Bachelors",
  },
  {
    id: 4,
    name: "Ananya Verma",
    initials: "AV",
    photo: "",
    quote:
      "Clear checklists, quick document feedback, and honest guidance on visa timelines. Even after I arrived on campus, the pre-departure briefing made settling in effortless.",
    achievement: "MD General Medicine • Full Seat",
    intake: "October Intake",
    university: "Semmelweis University",
    destination: "Budapest, Hungary",
    programType: "MBBS",
  },
];

export default function SuccessStories() {
  return (
    <section
      aria-labelledby="stories"
      className="relative overflow-hidden bg-[#F5F7FB] py-14 lg:py-24"
    >
     

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
        
            <h2
              id="stories"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2344] sm:text-3xl lg:text-4xl"
            >
              Student success stories
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              How applicants turned shortlists, scholarship essays, and visa files into
              confirmed offers abroad.
            </p>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-2xs">
              <span className="font-extrabold text-[#0b2344]">98.4%</span>
              <span className="ml-1.5 text-slate-600">Visa approval rate</span>
            </div>
            <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-2xs">
              <span className="font-extrabold text-[#b91c2e]">4.9 / 5</span>
              <span className="ml-1.5 text-slate-600">Applicant rating</span>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Pagination, A11y, Autoplay]}
          spaceBetween={24}
          slidesPerView={1.12}
          autoplay={{ delay: 5500, disableOnInteraction: true, pauseOnMouseEnter: true }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          className="mt-10 !pb-14 [--swiper-pagination-bullet-inactive-color:#94a3b8] [--swiper-pagination-bullet-inactive-opacity:0.45] [--swiper-pagination-color:#b91c2e]"
        >
          {stories.map((s) => (
            <SwiperSlide key={s.id} className="!h-auto">
              <figure className="group relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0b2344]/25 hover:shadow-xl sm:p-7">
              
                {/* Achievement & intake row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#b91c2e]/10 px-3 py-1.5 text-xs font-bold text-[#b91c2e]">
                    <LuAward className="size-3.5 shrink-0" aria-hidden="true" />
                    {s.achievement}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {s.intake}
                  </span>
                </div>

                {/* Quote block */}
                <div className="relative mt-5 flex-1">
                  <LuQuote
                    aria-hidden="true"
                    className="mb-2 size-7 text-[#0b2344]/15 transition-colors group-hover:text-[#b91c2e]/25"
                  />
                  <blockquote className="text-[15px] font-medium leading-7 text-slate-700">
                    “{s.quote}”
                  </blockquote>
                </div>

                {/* Student footer */}
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                  <span className="relative grid size-13 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#0b2344] to-[#1e3a66] text-sm font-extrabold tracking-wide text-white ring-2 ring-slate-100">
                    {s.photo ? (
                      <Image
                        src={s.photo}
                        alt={s.name}
                        fill
                        sizes="52px"
                        className="object-cover"
                      />
                    ) : s.initials ? (
                      s.initials
                    ) : (
                      <LuUser aria-hidden="true" className="size-6" />
                    )}
                  </span>

                  <span className="min-w-0 text-xs text-slate-600">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-base font-extrabold text-[#0b2344]">
                        {s.name}
                      </span>
                      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0b2344]">
                        {s.programType}
                      </span>
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 truncate font-medium text-slate-700">
                      <LuGraduationCap
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-[#b91c2e]"
                      />
                      <span className="truncate">{s.university}</span>
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-slate-500">
                      <LuMapPin aria-hidden="true" className="size-3.5 shrink-0" />
                      <span className="truncate">{s.destination}</span>
                    </span>
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}