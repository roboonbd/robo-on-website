import type { Metadata } from "next";
import { ServiceArt, StartProject, TextLink, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";

export const metadata: Metadata = {
  title: "About | Robo On",
  description: "Robo On brings embedded hardware, robotics and software together in one team.",
};

const values = [
  { title: "Hardware And Software Together", text: "The people writing the firmware talk to the people laying out the board and building the app. Problems get solved once, in the right place." },
  { title: "Built To Be Understood", text: "We explain how your project works, so you can present it, use it and improve it after we hand it over." },
  { title: "Teaching What We Do", text: "Our home robotics course puts the same skills in the hands of students in Sylhet, from the first circuit to a working robot." },
];

export default function About() {
  return (
    <div className="w-full">
      <header className={`${wrap} grid items-center gap-10 pt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pt-20`}>
        <div className="lg:pb-24">
          <h1 className={pageTitle}>We Close The Gap Between The Physical And The Digital</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink lg:text-xl lg:leading-relaxed">
            Robo On is an engineering team working where embedded hardware, robotics and software meet. We don&apos;t only advise. We build the thing with you.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 pb-14 lg:pb-24">
          {(["embedded", "3d", "iot", "pcb"] as const).map((id) => <ServiceArt key={id} id={id} className="aspect-square rounded-[20px] p-3" />)}
        </div>
      </header>

      <section className="bg-white">
        <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20 lg:py-28`}>
          <h2 className={`${sectionTitle} text-navy`}>How We Think About The Work</h2>
          <div className="divide-y divide-rule border-y border-rule">
            {values.map((value) => (
              <div key={value.title} className="py-8">
                <h3 className="text-2xl font-semibold text-navy">{value.title}</h3>
                <p className="mt-2 text-lg text-grey">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-16 lg:py-20`}>
        <h2 className={`${sectionTitle} text-navy`}>The Best Introduction Is The Work</h2>
        <TextLink href="/projects">See Our Projects</TextLink>
      </section>
      <StartProject />
    </div>
  );
}
