import Image, { StaticImageData } from "next/image";
import FaqAccordion, { type Faq } from "@/components/global/accordian";
import { banner } from "@/assets";

type Props = { title?: string; items?: Faq[]; images?: [StaticImageData, StaticImageData] };

const defaultFaqs: Faq[] = [
  { q: "Am I eligible to study abroad?", a: "It depends on your course, country and marks. Indian students planning MBBS abroad also need to qualify NEET. Share your profile and we will check the requirements." },
  { q: "Do I need IELTS?", a: "Many English-speaking destinations ask for IELTS or another English test. Some universities accept other proof of English, so check the rule for your chosen course." },
  { q: "How much are the tuition fees?", a: "Fees vary by country, university and course. We give you a breakdown of tuition and living costs before you decide." },
  { q: "Can I get a scholarship?", a: "Some universities and organisations offer scholarships based on marks or financial need. Approval depends on their rules." },
  { q: "Which documents are needed for a visa?", a: "Usually a passport, offer letter, proof of funds, academic records and photographs. The exact list depends on the country." },
];

export default function FaqSection({
  title = "Frequently asked questions",
  items = defaultFaqs,
  images = [banner, banner],
}: Props) {
  return (
    <section className="bg-white py-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className="mb-8 text-3xl font-extrabold text-[#0b2344] lg:text-4xl">{title}</h2>
          <FaqAccordion items={items} />
        </div>

        <div className="mx-auto grid w-full max-w-md grid-cols-6 self-center pb-6">
          <div className="relative col-span-5 col-start-1 row-start-1 aspect-[4/5] w-4/5 overflow-hidden rounded-3xl">
            <Image src={images[0]} alt="" fill className="object-cover" />
          </div>
          <div className="relative col-span-4 col-start-3 row-start-1 mt-40 aspect-square overflow-hidden rounded-3xl border-8 border-[#f5f7fb] shadow-xl sm:mt-52">
            <Image src={images[1]} alt="" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}