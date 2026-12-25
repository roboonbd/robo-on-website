import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import PresentingRobot from "@/components/projects/PresentingRobot";
import { StartProject, btnPrimary, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { contact, projectServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Project Services | Robo On",
  description: "University, capstone, science fair, electrical, mechanical and AI/ML projects, 3D printing, websites, thesis papers, assignments and presentation slides.",
};

// From Robo On's own project service posts on Facebook
const included: [IconName, string, string][] = [
  ["bulb", "Idea Development", "Turn a rough thought into a topic you can build and defend."],
  ["embedded", "Circuit Design And Build", "The circuit designed, assembled and tested."],
  ["3d", "3D And PCB Design", "Enclosures, parts and boards made for your project."],
  ["slides", "Report And Presentation", "Help with the written report and the slides."],
  ["mentor", "Training And Guidance", "We take you through it, so you can present with confidence."],
];
const promises = ["On-Time Delivery", "Student-Budget Packages", "Direct Support From Our Engineers"];

export default function ProjectServices() {
  return (
    <div className="w-full">
      <header className={`${wrap} grid items-center gap-10 pt-10 pb-16 lg:grid-cols-2 lg:gap-14 lg:pt-14 lg:pb-20`}>
        <div>
          <h1 className={pageTitle}>Your Project, From Idea To Final Slide</h1>
          <p className="mt-6 max-w-xl text-lg text-ink lg:text-xl lg:leading-relaxed">Project services for university, capstone and science fair students. Bring us the whole project, or just the part you are stuck on.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact?service=university" className={btnPrimary}>Discuss Your Project</Link>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={btnQuiet}>WhatsApp {contact.phone}</a>
          </div>
        </div>
        <PresentingRobot />
      </header>

      <section className="bg-white">
        <div className={`${wrap} divide-y divide-rule py-6 lg:py-10`}>
          {projectServices.map((group) => (
            <div key={group.id} id={group.id} className="grid scroll-mt-20 gap-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <h2 className={`${sectionTitle} text-navy`}>{group.title}</h2>
                <p className="mt-4 max-w-md text-lg text-grey">{group.text}</p>
              </div>
              <ul className="grid gap-4">
                {group.items.map((item) => (
                  <li key={item.topic} id={item.topic} className="scroll-mt-28">
                    <Link href={`/contact?service=${item.topic}`} className="group flex items-start gap-5 rounded-[20px] bg-cream p-5 transition-colors hover:bg-[#e6eefb] sm:items-center sm:gap-7 sm:p-7">
                      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-primary sm:h-20 sm:w-20"><SmartIcon name={item.icon} className="h-9 w-9 sm:h-12 sm:w-12" /></span>
                      <span>
                        <span className="block text-2xl font-semibold text-navy">{item.title}</span>
                        <span className="mt-1.5 block text-grey sm:text-lg">{item.text}</span>
                        <span className="mt-3 inline-flex items-center gap-2 font-semibold text-primary">Ask About This <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className={`${wrap} py-20 lg:py-24`}>
          <h2 className={sectionTitle}>What The Full Package Covers</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {included.map(([icon, title, text]) => (
              <li key={title}>
                <SmartIcon name={icon} className="h-14 w-14" />
                <h3 className="mt-5 text-2xl font-semibold leading-snug">{title}</h3>
                <p className="mt-2 max-w-xs text-[#c9d8f2]">{text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/20 pt-7 text-lg font-semibold">
            {promises.map((promise) => <li key={promise} className="flex items-center gap-2.5"><Check size={20} strokeWidth={3} className="text-sun" />{promise}</li>)}
          </ul>
        </div>
      </section>

      <FeaturedProjects title="Projects We Have Built" />
      <StartProject title="Got A Deadline? Start Early." text="Tell us your topic, your department and the submission date. We will tell you what is possible." />
    </div>
  );
}
