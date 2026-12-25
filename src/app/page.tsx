import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroScene from "@/components/home/HeroScene";
import CourseRover from "@/components/course/CourseRover";
import ServiceExplorer from "@/components/home/ServiceExplorer";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import { StartProject, TextLink, btnPrimary, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { projectServices, steps } from "@/lib/content";

const stepIcons: IconName[] = ["chat", "plan", "build", "handover"];
const courseFacts: [IconName, string, string][] = [["write", "১৬টি", "ক্লাস"], ["calendar", "২ মাস", "কোর্স"], ["rover", "৭টি", "মডিউল"]];
const tools = ["Arduino", "ESP32", "ROS 2", "MQTT", "SolidWorks", "Fusion 360", "React", "Next.js"];

export default function Home() {
  return (
    <div className="w-full">
      <section className={`${wrap} grid items-center gap-10 pt-10 pb-14 lg:grid-cols-2 lg:gap-14 lg:pt-14 lg:pb-20`}>
        <div>
          <h1 className={pageTitle}>Your idea, built and switched on.</h1>
          <p className="mt-6 max-w-xl text-lg text-ink lg:text-xl lg:leading-relaxed">
            University, capstone and science fair projects, plus robots, IoT devices, circuit boards and software. Robo On builds it with you, from the first idea to the final slide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={btnPrimary}>Start a project</Link>
            <Link href="/project-services" className={btnQuiet}>See project services</Link>
          </div>
        </div>
        <HeroScene />
      </section>

      <section aria-label="Tools we use" className="border-y border-rule">
        <ul className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 font-head text-lg font-medium text-navy/70`}>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>

      <section className="bg-navy text-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="max-w-2xl">
              <h2 className={sectionTitle}>Project services</h2>
              <p className="mt-4 text-lg text-[#c9d8f2]">The build, the report and the slides, from one team. Pick what you need help with.</p>
            </div>
            <TextLink href="/project-services" className="text-white hover:text-sun">See all project services</TextLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {projectServices.map((group) => (
              <div key={group.id} className="rounded-[24px] bg-[#152c5b] p-3 pt-6 sm:p-5 sm:pt-7">
                <h3 className="px-3 font-sans text-lg font-medium text-[#aac3eb]">{group.title}</h3>
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li key={item.topic}>
                      <Link href={`/project-services#${item.topic}`} className="group flex items-center gap-4 rounded-2xl px-3 py-3 text-xl font-semibold transition-colors hover:bg-primary sm:text-2xl">
                        <SmartIcon name={item.icon} className="h-10 w-10" />
                        {item.title}
                        <ArrowRight size={22} className="ml-auto shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${sectionTitle} max-w-3xl text-navy`}>One team for the board, the body and the app</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-grey">Most projects need more than one skill. You can bring us a single part or the whole thing.</p>
          <ServiceExplorer />
        </div>
      </section>

      <FeaturedProjects title="Recent work" />

      <section className="bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${sectionTitle} text-navy`}>How a project runs</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {steps.map((step, i) => (
              <li key={step.title} className="relative lg:pr-10">
                <div className="mb-6 flex items-center">
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[20px] bg-[#e6eefb] text-primary"><SmartIcon name={stepIcons[i]} /></span>
                  {i < steps.length - 1 && <svg className="hidden h-1.5 flex-1 lg:block lg:-mr-10" aria-hidden="true"><line x1="0" y1="3" x2="100%" y2="3" stroke="#b9cff2" strokeWidth={3} /><line className="a-pulse" x1="0" y1="3" x2="100%" y2="3" stroke="#1262dc" strokeWidth={3} /></svg>}
                </div>
                <h3 className="text-2xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-grey">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 lg:py-28`}>
        <div lang="bn" className="grid items-end overflow-hidden rounded-[28px] bg-[#dbe7fb] text-navy lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          <div className="relative z-10 px-6 pt-12 sm:px-12 lg:py-16 lg:pr-0">
            <h2 className="font-bangla text-4xl font-bold leading-[1.25] sm:text-5xl sm:leading-[1.2]">বাসায় বসেই রোবটিক্স শিখুন</h2>
            <p className="mt-4 max-w-lg font-bangla text-xl leading-relaxed">
              সিলেটে মেন্টর আপনার বাসায় এসে হাতে-কলমে শেখাবেন। ক্লাস ৪ থেকে যেকোনো বয়সের শিক্ষার্থীর জন্য।
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-9 gap-y-5 font-bangla">
              {courseFacts.map(([icon, value, label]) => (
                <div key={label} className="flex items-center gap-3">
                  <SmartIcon name={icon} className="h-11 w-11 text-primary" />
                  <div className="flex flex-col-reverse"><dt className="leading-snug">{label}</dt><dd className="text-2xl font-bold leading-tight">{value}</dd></div>
                </div>
              ))}
            </dl>
            <Link href="/course" className={`${btnPrimary} mt-9 font-bangla text-lg`}>কোর্সের বিস্তারিত দেখুন</Link>
          </div>
          <CourseRover className="w-full overflow-visible px-4" />
        </div>
      </section>

      <StartProject />
    </div>
  );
}
