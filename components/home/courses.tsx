"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { banner } from "@/assets";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  LuBriefcase,
  LuMonitor,
  LuCog,
  LuHeartPulse,
  LuUtensils,
  LuPalette,
  LuArrowRight,
  LuArrowLeft,
} from "react-icons/lu";
import { HiOutlineArrowRight } from "react-icons/hi";

// Update the href values to match your routes.
const courses = [
  {
    title: "Business & Management",
    text: "BBA, MBA, finance, marketing and international business.",
    href: "/courses/business-management",
    image: "/images/courses/business-management.jpg",
    icon: LuBriefcase,
  },
  {
    title: "Computer Science & IT",
    text: "Software, data science, artificial intelligence and cyber security.",
    href: "/courses/computer-science-it",
    image: "/images/courses/computer-science-it.jpg",
    icon: LuMonitor,
  },
  {
    title: "Engineering",
    text: "Mechanical, civil, electrical, electronics and aerospace.",
    href: "/courses/engineering",
    image: "/images/courses/engineering.jpg",
    icon: LuCog,
  },
  {
    title: "Healthcare & Nursing",
    text: "Nursing, public health, pharmacy and allied health sciences.",
    href: "/courses/healthcare-nursing",
    image: "/images/courses/healthcare-nursing.jpg",
    icon: LuHeartPulse,
  },
  {
    title: "Hospitality & Tourism",
    text: "Hotel management, culinary arts, travel and events.",
    href: "/courses/hospitality-tourism",
    image: "/images/courses/hospitality-tourism.jpg",
    icon: LuUtensils,
  },
  {
    title: "Arts & Humanities",
    text: "Design, media, languages, psychology and social sciences.",
    href: "/courses/arts-humanities",
    image: "/images/courses/arts-humanities.jpg",
    icon: LuPalette,
  },
];

export default function PopularCourses() {
  const reduce = useReducedMotion();
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  const arrow =
    "grid size-11 place-items-center rounded-lg border border-slate-300 bg-white text-[#0b2344] hover:border-[#b91c2e] hover:text-[#b91c2e]";

  return (
    <section
      aria-labelledby="popular-courses"
      className="bg-[#f5f7fb] py-8 md:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-360 px-4 lg:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5">
        <div className="">
          <h2
            id="popular-courses"
            className="text-3xl font-bold text-[#0b2344] lg:text-4xl"
          >
            Popular courses
          </h2>
          <p className="mt-4 max-w-sm leading-7 text-slate-600">
            Pick a field to see study options. Not sure which suits you? A
            counsellor can help you decide.
          </p>
          <Link
              href="#book-counselling"
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-[#0A2342] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#0876CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]"
            >
              Book free counselling
              <HiOutlineArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

           <div className="mt-2 md:mt-7 flex max-md:justify-end gap-2">
            <button type="button" aria-label="Previous course" onClick={() => swiper?.slidePrev()} className={arrow}>
              <LuArrowLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next course" onClick={() => swiper?.slideNext()} className={arrow}>
              <LuArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="min-w-0">
          <Swiper
            modules={[Autoplay, Pagination, A11y]}
            onSwiper={setSwiper}
            spaceBetween={20}
            slidesPerView={1.15}
            rewind
            breakpoints={{ 640: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }}
            autoplay={
              reduce
                ? false
                : { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            pagination={{ clickable: true }}
            className="!pb-12 [--swiper-pagination-color:#b91c2e]"
          >
            {courses.map(({ title, text, href, image, icon: Icon }) => (
              <SwiperSlide key={title} className="!h-auto">
                <Link
                  href={href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b91c2e]"
                >
                  <div className="relative aspect-4/3 lg:aspect-2/1 overflow-hidden bg-slate-200">
                    <Image
                      src={banner}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 280px, (min-width: 640px) 50vw, 85vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <Icon aria-hidden="true" className="size-6 text-[#b91c2e]" />
                    <h3 className="mt-3 text-lg font-semibold text-[#0b2344]">
                      {title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                    <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#0b2344] group-hover:text-[#b91c2e]">
                      View courses <LuArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </div>
    </section>
  );
}