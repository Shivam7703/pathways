"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import { HiOutlineArrowRight } from "react-icons/hi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import { banner } from "@/assets";

/* Yaha countries, descriptions aur links badal sakte ho.
   flag = 2-letter country code (flagcdn.com se aata hai) */
const DESTINATIONS = [
  {
    name: "Russia",
    flag: "ru",
    href: "/mbbs-in-russia",
    text: "Long-established medical universities offering MBBS in English.",
  },
  {
    name: "Georgia",
    flag: "ge",
    href: "/mbbs-in-georgia",
    text: "European-style teaching in compact, student-friendly cities.",
  },
  {
    name: "Kazakhstan",
    flag: "kz",
    href: "/mbbs-in-kazakhstan",
    text: "Modern campuses in Almaty and Astana with English-medium programmes.",
  },
  {
    name: "Uzbekistan",
    flag: "uz",
    href: "/mbbs-in-uzbekistan",
    text: "A fast-growing choice close to India with manageable living costs.",
  },
  {
    name: "Kyrgyzstan",
    flag: "kg",
    href: "/mbbs-in-kyrgyzstan",
    text: "Budget-friendly MBBS with a large Indian student community.",
  },
  {
    name: "China",
    flag: "cn",
    href: "/mbbs-in-china",
    text: "Big university hospitals and English-medium MBBS at recognised universities.",
  },
  {
    name: "Nepal",
    flag: "np",
    href: "/mbbs-in-nepal",
    text: "Close to home, with familiar food and culture and short travel time.",
  },
  {
    name: "Bangladesh",
    flag: "bd",
    href: "/mbbs-in-bangladesh",
    text: "A curriculum pattern, climate and culture that feel close to India.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const navBtn =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-[#0A2342]/15 bg-white text-xs text-[#0A2342] transition hover:border-[#0A2342] hover:bg-[#0A2342] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876CE]";

function Destinations() {
  const reduce = useReducedMotion();

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-white py-10 lg:py-24"
    >
      {/* Pagination bullets (Swiper ke default style ki jagah) */}
      <style>{`
        .dest-bullet { display:inline-block; width:10px; height:6px; margin:0 4px; border-radius:9999px; background:rgba(10,35,66,.18); cursor:pointer; transition:width .3s, background .3s; }
        .dest-bullet-active { width:28px; background:#B8893B; }
      `}</style>

      <div className="mx-auto max-w-360 px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2
              id="destinations-heading"
              className="max-w-[20ch] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0A2342] sm:text-4xl lg:text-[2.6rem]"
            >
              Explore study destinations
            </h2>
            <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-slate-600">
              Compare countries on teaching, living costs and student life, then
              shortlist the ones that fit your budget and goals.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous destinations"
                className={`dest-prev ${navBtn}`}
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next destinations"
                className={`dest-next ${navBtn}`}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-10"
        >
          <Swiper
            key={reduce ? "static" : "auto"}
            modules={[Navigation, Pagination, Autoplay, A11y]}
            slidesPerView={1.12}
            spaceBetween={20}
            rewind
            grabCursor
            navigation={{ prevEl: ".dest-prev", nextEl: ".dest-next" }}
            pagination={{
              el: ".dest-pagination",
              clickable: true,
              bulletClass: "dest-bullet",
              bulletActiveClass: "dest-bullet-active",
            }}
            autoplay={
              reduce
                ? false
                : { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            a11y={{ containerMessage: "Study destinations slider" }}
            className="!px-1 !pb-4 !pt-4 -mx-1"
          >
            {DESTINATIONS.map((d) => (
              <SwiperSlide key={d.name} className="!h-auto">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#0A2342]/10 bg-white shadow-[0_1px_0_rgba(10,35,66,0.24)] transition-shadow duration-300 hover:shadow-[0_28px_20px_-24px_rgba(10,35,66,0.35)]"
                >
                  {/* Colour wash taken from the flag + circular flag badge */}
                  <div className="relative">
                    <div className="relative h-32 md:h-44 overflow-hidden ">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <Image
                        src={banner}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full scale-125 object-cover  saturate-150 transition-transform duration-700 ease-out group-hover:scale-150"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-[#061A33]/15 to-[#061A33]/55"
                      />
                    </div>

                    <span className="absolute -bottom-7 left-5 h-14 w-14 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_8px_18px_-6px_rgba(10,35,66,0.5)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://flagcdn.com/${d.flag}.svg`}
                        alt={`Flag of ${d.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-11">
                    <h3 className="text-xl font-semibold tracking-tight text-[#0A2342]">
                      {d.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate-600">
                      {d.text}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#0A2342]/10 pt-4">
                      <Link
                        href={d.href}
                        className="text-[14px] font-semibold text-[#0A2342] transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-[#0876CE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0876CE]"
                      >
                        Explore {d.name}
                      </Link>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B91C2C]/50 text-[#B91C2C] transition-all duration-300 group-hover:border-[#B91C2C] group-hover:bg-[#B91C2C] group-hover:text-white"
                      >
                        <HiOutlineArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="dest-pagination mt-6 flex justify-center" />
        </motion.div>
      </div>
    </section>
  );
}

export default Destinations;