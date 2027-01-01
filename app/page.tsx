import ClientOnly from "@/components/global/ClientOnly";
import About from "@/components/home/about";
import Banner from "@/components/home/banner";
import WhyChooseUs from "@/components/home/choose";
import Stats from "@/components/home/count";
import Destinations from "@/components/home/country";
import PopularCourses from "@/components/home/courses";
import FaqSection from "@/components/home/faq";
import Scholarship from "@/components/home/scolarship";
import Services from "@/components/home/service";
import StudyJourney from "@/components/home/steps";
import SuccessStories from "@/components/home/successstory";

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Stats />
      <ClientOnly fallback={<div className="min-h-150" />}>
        <Destinations />
      </ClientOnly>
      <WhyChooseUs />
      <Services />
      <ClientOnly fallback={<div className="min-h-150" />}>
        <PopularCourses />
      </ClientOnly>
      <Scholarship />
      <StudyJourney />
      <ClientOnly fallback={<div className="min-h-125" />}>
        <SuccessStories />
      </ClientOnly>
      <FaqSection />
    </>
  );
}