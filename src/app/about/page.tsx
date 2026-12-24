import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Dots, Gear, Plus, PosterTitle, Robot, SectionLabel, Swoosh, btnPrimary } from "@/components/ui/PosterArt";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Years Industry Exp." },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support & Dedication" },
];

export default function About() {
  return (
    <div className="w-full">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <div className="w-fit">
            <PosterTitle as="h1" top="Engineering" bottom="the unknown" />
            <Swoosh className="mt-3 h-4 w-full text-navy" />
          </div>
          <p className="mt-6 max-w-2xl text-xl text-ink">
            At RoboON, we blend hardware precision with software scalability to solve the world&apos;s most complex technical challenges.
          </p>
        </div>
        <div data-art className="relative flex items-end justify-center">
          <Gear className="w-24 self-center" />
          <Robot className="h-64 lg:h-80 w-auto" />
          <Gear teeth={8} className="w-16" />
          <Dots className="absolute top-2 right-2 text-primary" />
          <Plus className="absolute bottom-2 left-2 text-primary" />
        </div>
      </header>

      <section className="border-t-2 border-navy bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2><SectionLabel className="text-navy">Our Mission</SectionLabel></h2>
          <div className="space-y-5 text-lg lg:text-xl leading-relaxed text-ink">
            <p>
              Founded in a garage by a team of frustrated engineers, RoboON was created to bridge the widening gap between the physical and digital worlds.
            </p>
            <p>
              We believe that true innovation happens at the intersection of embedded hardware, intelligent robotics, and robust software architectures. That&apos;s why we don&apos;t just act as consultants. We build the future alongside our clients.
            </p>
            <Link href="/contact" className={`${btnPrimary} mt-3 text-base`}>Start Your Project <ArrowRight size={20} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-l-[7px] border-sun pl-4 lg:pl-5">
              <dt className="mt-1 sm:text-lg text-[#c9d8f2]">{stat.label}</dt>
              <dd className="font-display text-5xl lg:text-7xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
