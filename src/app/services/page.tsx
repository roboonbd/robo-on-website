import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ServiceArt, StartProject, btnLight, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { SmartIcon } from "@/components/ui/SmartIcon";
import { services, studentServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services | Robo On",
  description: "Embedded systems, robotics, PCB design, 3D design and printing, app and web development, and IoT projects.",
};

export default function Services() {
  return (
    <div className="w-full">
      <header className={`${wrap} pt-14 pb-10 lg:pt-20`}>
        <h1 className={`${pageTitle} max-w-4xl`}>What we can build for you</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink lg:text-xl">Pick one service, or combine them. Hardware, mechanics and software can all come from the same team.</p>
      </header>

      <nav aria-label="Jump to a service" className="border-y border-rule bg-cream lg:sticky lg:top-20 lg:z-30">
        <div className={`${wrap} flex gap-7 overflow-x-auto no-scrollbar`}>
          {services.map((service) => (
            <a key={service.id} href={`#${service.id}`} className="flex min-h-14 shrink-0 items-center gap-2 font-medium text-navy hover:text-primary"><SmartIcon name={service.id} className="h-6 w-6 text-primary" />{service.title}</a>
          ))}
          <a href="#students" className="flex min-h-14 shrink-0 items-center font-medium text-navy hover:text-primary">For students</a>
        </div>
      </nav>

      <div className={`${wrap} space-y-20 py-16 lg:space-y-28 lg:py-24`}>
        {services.map((service, i) => (
          <section key={service.id} id={service.id} className="grid scroll-mt-28 items-center gap-8 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16">
            <ServiceArt id={service.id} className={`aspect-[320/220] rounded-[24px] ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <h2 className={`${sectionTitle} text-navy`}>{service.title}</h2>
              <p className="mt-3 text-xl font-medium text-primary">{service.line}</p>
              <p className="mt-4 text-lg text-ink">{service.description}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-navy"><Check size={18} strokeWidth={3} className="shrink-0 text-primary" />{feature}</li>
                ))}
              </ul>
              <Link href={`/contact?service=${service.id}`} className={`${btnQuiet} mt-8`}>Request a quote</Link>
            </div>
          </section>
        ))}
      </div>

      <section id="students" className="scroll-mt-20 bg-navy text-white">
        <div className={`${wrap} py-20 lg:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className={sectionTitle}>For students</h2>
              <p className="mt-4 text-lg text-[#c9d8f2]">Help with the build, the report and the presentation, so your project holds together from first circuit to final slide.</p>
            </div>
            <Link href="/contact?service=student" className={btnLight}>Discuss your project</Link>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {studentServices.map((group, i) => (
              <div key={group.title} className="border-t border-white/25 pt-6">
                <SmartIcon name={(["rover", "bolt", "write"] as const)[i]} className="mb-5 h-14 w-14" />
                <h3 className="font-sans font-medium text-[#aac3eb]">{group.title}</h3>
                <ul className="mt-3 space-y-2 text-xl font-semibold">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-20 lg:pt-28"><StartProject title="Not sure which service you need?" text="Describe the result you want. We will tell you what it takes to get there." /></div>
    </div>
  );
}
