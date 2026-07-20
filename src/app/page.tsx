import { Hero } from "@/components/sections/hero";
import { ScheduleFlow } from "@/components/sections/schedule-flow";
import { Brand } from "@/components/sections/brand";
import { Instructor } from "@/components/sections/instructor";
import { Programs } from "@/components/sections/programs";
import { Studio } from "@/components/sections/studio";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScheduleFlow />
      <Brand />
      <Instructor />
      <Programs />
      <Studio />
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  );
}
