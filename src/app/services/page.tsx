import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ServiceArt, StartProject, btnLight, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { SmartIcon } from "@/components/ui/SmartIcon";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Engineering Services | Robo On",
  description: "Embedded systems, robotics, PCB design, 3D design and printing, app and web development, and IoT projects.",
};

export default function Services() {
  return (
    <div className="w-full">
      <header className={`${wrap} pt-14 pb-10 lg:pt-20`}>
        <h1 className={`${pageTitle} max-w-4xl`}>Engineering Services</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink lg:text-xl">Pick one service, or combine them. Hardware, mechanics and software can all come from the same team.</p>
      </header>

      <nav aria-label="Jump to a service" className="border-y border-rule bg-cream lg:sticky lg:top-20 lg:z-30">
        <div className={`${wrap} flex gap-7 overflow-x-auto no-scrollbar lg:gap-5`}>
          {services.map((service) => (
            <a key={service.id} href={`#${service.id}`} className="flex min-h-14 shrink-0 items-center gap-2 font-medium text-navy hover:text-primary"><SmartIcon name={service.id} className="h-6 w-6 text-primary" />{service.title}</a>
          ))}
          <Link href="/project-services" className="flex min-h-14 shrink-0 items-center font-medium text-navy hover:text-primary">Project Services</Link>
        </div>
      </nav>

      <div className={`${wrap} space-y-20 py-16 lg:space-y-28 lg:py-24`}>
        {services.map((service, i) => (
          <section key={service.id} id={service.id} className="grid scroll-mt-28 items-center gap-8 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16">
            <ServiceArt id={service.id} className={`rise aspect-[320/220] rounded-[24px] ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <h2 className={`${sectionTitle} text-navy`}>{service.title}</h2>
              <p className="mt-3 text-xl font-medium text-primary">{service.line}</p>
              <p className="mt-4 text-lg text-ink">{service.description}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-navy"><Check size={18} strokeWidth={3} className="shrink-0 text-primary" />{feature}</li>
                ))}
              </ul>
              <Link href={`/contact?service=${service.id}`} className={`${btnQuiet} mt-8`}>Request A Quote</Link>
            </div>
          </section>
        ))}
      </div>

      <section id="students" className="scroll-mt-20 bg-navy text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-8 py-16 lg:py-20`}>
          <div className="max-w-2xl">
            <h2 className={sectionTitle}>Working On A University Or Science Project?</h2>
            <p className="mt-4 text-lg text-[#c9d8f2]">Project services cover the build, the report and the slides.</p>
          </div>
          <Link href="/project-services" className={btnLight}>See Project Services</Link>
        </div>
      </section>
      <div className="pt-20 lg:pt-28"><StartProject title="Not Sure Which Service You Need?" text="Describe the result you want. We will tell you what it takes to get there." /></div>
    </div>
  );
}
