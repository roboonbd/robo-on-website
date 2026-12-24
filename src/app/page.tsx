"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, limit, orderBy } from "firebase/firestore";
import HeroScene from "@/components/home/HeroScene";
import CourseRover from "@/components/course/CourseRover";
import ServiceExplorer from "@/components/home/ServiceExplorer";
import ProjectCard from "@/components/projects/ProjectCard";
import { StartProject, TextLink, btnLight, btnPrimary, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { LcdLoader } from "@/components/ui/Lcd";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { steps, studentServices } from "@/lib/content";

const groupIcons: IconName[] = ["rover", "bolt", "write"];
const stepIcons: IconName[] = ["chat", "plan", "build", "handover"];
const courseFacts: [IconName, string, string][] = [["write", "১৬টি", "ক্লাস"], ["calendar", "২ মাস", "কোর্স"], ["rover", "৭টি", "মডিউল"]];
const tools = ["Arduino", "ESP32", "ROS 2", "MQTT", "SolidWorks", "Fusion 360", "React", "Next.js"];

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const projectQuery = query(collection(db, "projects"), limit(3), orderBy("createdAt", "desc"));

        const projectSnap = await getDocs(projectQuery);
        const projects = projectSnap.docs.map(doc => {
          const d = doc.data();
          const images = d.images || (d.image ? [d.image] : []);
          return { id: doc.id, ...d, image: images[0] };
        });

        setFeaturedProjects(projects);
      } catch (err) {
        console.error("Error fetching homepage data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="w-full">
      <section className={`${wrap} grid items-center gap-10 pt-10 pb-14 lg:grid-cols-2 lg:gap-14 lg:pt-14 lg:pb-20`}>
        <div>
          <h1 className={pageTitle}>Your idea, built and switched on.</h1>
          <p className="mt-6 max-w-xl text-lg text-ink lg:text-xl lg:leading-relaxed">
            Robo On designs and builds robots, IoT devices, circuit boards and the software that runs them, for students and businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={btnPrimary}>Start a project</Link>
            <Link href="/projects" className={btnQuiet}>See our work</Link>
          </div>
        </div>
        <HeroScene />
      </section>

      <section aria-label="Tools we use" className="border-y border-rule">
        <ul className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 font-head text-lg font-medium text-navy/70`}>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${sectionTitle} max-w-3xl text-navy`}>One team for the board, the body and the app</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-grey">Most projects need more than one skill. You can bring us a single part or the whole thing.</p>
          <ServiceExplorer />
        </div>
      </section>

      {(loading || featuredProjects.length > 0) && (
        <section aria-busy={loading} className={`${wrap} py-20 lg:py-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className={`${sectionTitle} text-navy`}>Recent work</h2>
            <TextLink href="/projects">All projects</TextLink>
          </div>
          {loading ? (
            <LcdLoader label="Loading work" className="items-center py-28" />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          )}
        </section>
      )}

      <section className="bg-navy text-white">
        <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20 lg:py-28`}>
          <div>
            <h2 className={sectionTitle}>Studying? We help with academic projects too</h2>
            <p className="mt-5 max-w-lg text-lg text-[#c9d8f2]">
              University, capstone or science fair: get help with the build, the report and the slides from the same team.
            </p>
            <Link href="/contact?service=student" className={`${btnLight} mt-8`}>Discuss your project</Link>
          </div>
          <dl className="divide-y divide-white/20 border-y border-white/20">
            {studentServices.map((group, i) => (
              <div key={group.title} className="grid grid-cols-[56px_minmax(0,1fr)] items-center gap-x-5 py-7 sm:gap-x-7">
                <SmartIcon name={groupIcons[i]} className="row-span-2 h-14 w-14" />
                <dt className="font-medium text-[#aac3eb]">{group.title}</dt>
                <dd className="col-start-2 text-xl font-semibold leading-relaxed">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
