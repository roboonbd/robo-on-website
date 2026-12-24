"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, limit, orderBy } from "firebase/firestore";
import HeroScene from "@/components/home/HeroScene";
import ServiceExplorer from "@/components/home/ServiceExplorer";
import ProjectCard from "@/components/projects/ProjectCard";
import { StartProject, TextLink, btnLight, btnPrimary, btnQuiet, pageTitle, sectionTitle, wrap } from "@/components/ui/Brand";
import { steps, studentServices } from "@/lib/content";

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
        <HeroScene projects={featuredProjects} />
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
            <div className="h-[460px] rounded-[20px] bg-sand/60" />
          ) : (
            <div className="grid gap-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
              {featuredProjects.map((project, i) => (
                <div key={project.id} className={i === 0 ? "md:col-span-2" : ""}><ProjectCard project={project} large={i === 0} /></div>
              ))}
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
            {studentServices.map((group) => (
              <div key={group.title} className="grid gap-2 py-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6">
                <dt className="font-medium text-[#aac3eb]">{group.title}</dt>
                <dd className="text-xl font-semibold leading-relaxed">{group.items.join(", ")}</dd>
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
                <div className="mb-5 flex items-center">
                  <span className={`h-5 w-5 shrink-0 rounded-full border-[5px] ${i === steps.length - 1 ? "border-[#3fae92]" : "border-primary"}`} />
                  {i < steps.length - 1 && <span className="hidden h-[3px] w-full bg-primary lg:block lg:-mr-10" />}
                </div>
                <h3 className="text-2xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-grey">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 lg:py-28`}>
        <div lang="bn" className="grid overflow-hidden rounded-[28px] bg-sun text-navy lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="px-6 py-12 sm:px-12 lg:py-16">
            <h2 className="font-bangla text-4xl font-bold leading-[1.25] sm:text-5xl sm:leading-[1.2]">বাসায় বসেই রোবটিক্স শিখুন</h2>
            <p className="mt-4 max-w-lg font-bangla text-xl leading-relaxed">
              সিলেটে মেন্টর আপনার বাসায় এসে হাতে-কলমে শেখাবেন। ক্লাস ৪ থেকে যেকোনো বয়সের শিক্ষার্থীর জন্য।
            </p>
            <Link href="/course" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-navy px-6 py-3 font-bangla text-lg font-semibold text-white transition-colors hover:bg-primary">কোর্সের বিস্তারিত দেখুন</Link>
          </div>
          <dl className="grid grid-cols-3 content-center gap-4 border-t border-navy/20 px-6 py-8 font-bangla sm:px-12 lg:grid-cols-1 lg:gap-7 lg:border-l lg:border-t-0">
            {[["১৬টি", "ক্লাস"], ["২ মাস", "হাতে-কলমে কোর্স"], ["৭টি", "মডিউল"]].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end lg:flex-row-reverse lg:items-baseline lg:justify-end lg:gap-4">
                <dt className="text-lg">{label}</dt>
                <dd className="text-3xl font-bold sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StartProject />
    </div>
  );
}
