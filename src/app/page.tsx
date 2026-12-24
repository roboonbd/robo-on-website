"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Check, CodeXml, Cog, Cpu, Cuboid, Laptop, Mail, Phone, Rocket, Settings, Trophy, Zap } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { BarList, Bulb, Dots, Gear, Plus, PosterTitle, Robot, RobotTeam, SectionLabel, Swoosh, btnOutline, btnPrimary, btnSun } from "@/components/ui/PosterArt";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, limit, orderBy } from "firebase/firestore";

const projectServices = [
  { num: "01", label: "Academic", items: ["University Project", "Capstone Project"] },
  { num: "02", label: "Engineering", items: ["Science Fair Project", "3D Design & Printing", "Mechanical Project"] },
  { num: "03", label: "Tech & Software", items: ["Electrical Project", "AI/ML Project", "Website & Software"] },
  { num: "04", label: "Writing & Slides", items: ["Thesis Paper Writing", "Assignment Writing", "Presentation Slide Making"] },
];

const expertise = [
  { title: "Embedded Systems", id: "embedded", icon: Cpu, desc: "Custom firmware and hardware solutions." },
  { title: "Robotics", id: "robotics", icon: Bot, desc: "Automated systems and intelligent robots." },
  { title: "PCB Design", id: "pcb", icon: Settings, desc: "Professional schematic and layout services." },
  { title: "3D Design", id: "3d", icon: Cuboid, desc: "Rapid prototyping and CAD modeling." },
  { title: "App & Web Dev", id: "software", icon: CodeXml, desc: "Modern, scalable software applications." },
  { title: "IoT Projects", id: "iot", icon: Laptop, desc: "Connected devices and cloud platforms." },
];

const modules = [
  { icon: Zap, name: "ইলেকট্রনিক্স ও সার্কিটের মূল ধারণা" },
  { icon: CodeXml, name: "Arduino ও ESP32 প্রোগ্রামিং" },
  { icon: Cog, name: "সেন্সর, মোটর ও মোটর ড্রাইভার" },
  { icon: Cuboid, name: "রোবট তৈরি ও অ্যাসেম্বলি" },
  { icon: Rocket, name: "কন্ট্রোল লজিক ও অপটিমাইজেশন" },
  { icon: Trophy, name: "রোবটিক্স প্রতিযোগিতার প্রস্তুতি" },
  { icon: Bot, name: "নিজের একটি কার্যকর রোবট তৈরি" },
];

const courseBenefits = ["ব্যক্তিগত মেন্টরিং", "রোবটিক্স কিট অন্তর্ভুক্ত", "হাতে-কলমে শেখা", "কোচিং সেন্টারের ঝামেলা নেই"];

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Programmatic manual play trigger for mobile devices (iOS Safari Friendly)
  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          videoRef.current.muted = true;
          await videoRef.current.play();
        } catch (err) {
          console.log("Autoplay blocked, waiting for interaction");
        }
      }
    };

    // Try playing immediately and with a slight delay
    playVideo();
    const timeout = setTimeout(playVideo, 1000);

    // Fallback for strict iOS logic: play on first user interaction
    const handleGesture = () => {
      playVideo();
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('click', handleGesture);
    };

    window.addEventListener('touchstart', handleGesture);
    window.addEventListener('click', handleGesture);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('click', handleGesture);
    };
  }, []);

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

        setFeaturedProjects(projects.length > 0 ? projects : [
          { title: "Autonomous Hexapod", category: "Robotics", image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&q=80&w=800", desc: "6-legged bio-inspired robot." },
          { title: "Industrial Flight Controller", category: "PCB Design", image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800", desc: "High-integrity flight control system." },
          { title: "IoT Smart Home Ecosystem", category: "IoT", image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800", desc: "Unified cloud-controlled automation suite." }
        ]);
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
      {/* Hero: the poster's four quadrants around one headline */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:py-12">
        <div className="relative grid gap-10 lg:grid-cols-2 lg:grid-rows-[1fr_auto_1fr] lg:gap-0 lg:min-h-[720px]">
          {/* Cross dividers, broken by the headline */}
          <div className="hidden lg:block absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-ink" />
          <div className="hidden lg:block absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-ink" />

          <h1 className="relative z-10 w-fit lg:mx-auto lg:col-span-2 lg:row-start-2 lg:bg-cream lg:px-8 lg:py-4 font-display uppercase leading-[1.06] text-navy text-[clamp(4.2rem,21vw,7rem)] lg:text-center lg:text-[8.6rem]">
            Build the
            <span className="block text-primary">future</span>
            <Swoosh className="mt-3 h-5 w-full text-navy" />
          </h1>

          <div className="lg:row-start-1 lg:col-start-1 lg:pr-14 lg:pb-8">
            <SectionLabel>Robo On</SectionLabel>
            <p className="mt-5 max-w-md text-lg text-ink">
              Your premier partner for Embedded Systems, Robotics, PCB Design, Software Development, and expert Engineering Solutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services" className={btnPrimary}>Explore Services <ArrowRight size={20} /></Link>
              <Link href="/projects" className={btnOutline}>View Projects</Link>
            </div>
          </div>

          <div className="lg:row-start-1 lg:col-start-2 lg:pl-14 lg:pb-8">
            <div className="hidden lg:flex items-center justify-end gap-4 border-b-2 border-ink pb-3 mb-5 ml-auto w-fit">
              <p className="text-right font-head font-medium uppercase leading-snug tracking-[0.16em] text-ink">
                Your idea<span className="block font-bold text-primary">Our expertise</span>Real impact
              </p>
              <Bulb className="h-16 w-auto" />
            </div>
            <div className="ml-auto max-w-[400px] overflow-hidden rounded-[18px] border-[3px] border-navy bg-black max-lg:mx-0 max-lg:max-w-none">
              <video
                id="hero-video"
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                // @ts-ignore
                webkit-playsinline="true"
                preload="auto"
                aria-label="LCD display showing Robo ON services"
                className="block w-full aspect-[1920/915] object-cover object-top pointer-events-none"
              >
                <source src="/robo-on-website/hero-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div data-art className="relative lg:row-start-3 lg:col-start-1 flex items-end justify-center lg:justify-start lg:pt-8">
            <Gear className="w-24 self-center lg:w-28" />
            <Robot className="h-56 w-auto lg:h-60" />
            <Gear teeth={8} className="w-14 lg:w-16" />
            <Dots className="absolute top-4 right-4 lg:left-[330px] lg:right-auto lg:top-10 text-primary" />
            <Plus className="absolute bottom-2 left-2 text-primary" />
          </div>

          <div className="relative lg:row-start-3 lg:col-start-2 flex flex-col justify-end lg:pl-14 lg:pt-8">
            <RobotTeam className="hidden lg:block h-28 w-auto self-end mb-5" />
            <div className="rounded-[18px] bg-navy p-5 sm:p-6 text-white">
              <a href="https://wa.me/8801319759370" target="_blank" rel="noopener noreferrer" className="flex flex-wrap items-center gap-x-4 gap-y-1 hover:text-sun">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white"><Phone size={20} /></span>
                <span className="font-display text-3xl tracking-wide">01319-759370</span>
                <span className="font-head uppercase tracking-[0.14em] text-sm text-[#aac3eb] max-sm:pl-[60px]">Call / WhatsApp</span>
              </a>
              <a href="mailto:roboonbd@gmail.com" className="mt-3 flex items-center gap-4 font-semibold sm:text-lg hover:text-sun">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white"><Mail size={20} /></span>
                roboonbd@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Project services */}
      <section id="services" className="border-t-2 border-navy bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <div className="w-fit">
              <PosterTitle top="Project" bottom="Services" />
              <Swoosh className="mt-3 h-4 w-full text-navy" />
            </div>
            <p className="mt-6 max-w-md text-lg text-grey">
              From concept to production, we deliver high-quality engineering and software solutions tailored to your needs.
            </p>
            <Link href="/contact" className={`${btnPrimary} mt-7`}>Start Your Project <ArrowRight size={20} /></Link>
          </div>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {projectServices.map((group) => (
              <div key={group.num}>
                <SectionLabel num={group.num}>{group.label}</SectionLabel>
                <BarList items={group.items} className="mt-6" itemClassName="text-2xl" />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t-2 border-navy">
          <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <li key={item.id}>
                <Link href={`/services#${item.id}`} className="group flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-navy bg-white text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <item.icon size={26} />
                  </span>
                  <span>
                    <span className="block font-head text-xl font-bold uppercase text-navy group-hover:text-primary">{item.title}</span>
                    <span className="block text-grey">{item.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Home robotics course */}
      <section id="course" lang="bn" className="scroll-mt-20 bg-navy text-white font-bangla">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p lang="en" className="font-head text-2xl font-bold uppercase tracking-wide">Home Robotics Course</p>
            <h2 className="mt-4 font-bangla text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.15]">
              বাসায় বসেই রোবটিক্স <span className="text-sun">শিখুন!</span>
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-[#c9d8f2]">
              এবার সিলেটেই, ক্লাস হবে আপনার বাসাতেই। অভিজ্ঞ মেন্টর নিজে বাসায় এসে হাতে-কলমে শেখাবেন।
            </p>
            <p className="mt-7 flex flex-wrap items-baseline gap-x-4">
              <span className="text-6xl font-extrabold text-sun">১৬টি</span>
              <span className="text-2xl font-bold">ক্লাস, ২ মাসের হাতে-কলমে কোর্স</span>
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-lg">
              {courseBenefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary"><Check size={15} strokeWidth={3} /></span>
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#c9d8f2]">ক্লাস ৪ থেকে যেকোনো বয়সের শিক্ষার্থী</p>
          </div>

          <div className="rounded-[18px] bg-cream p-6 sm:p-8 text-ink">
            <div className="flex items-center justify-between gap-4">
              <span lang="en"><SectionLabel num="7" className="text-navy">Modules</SectionLabel></span>
              <span className="text-lg font-bold text-grey">কোর্সে যা শিখবেন</span>
            </div>
            <ol className="mt-5">
              {modules.map((module, i) => (
                <li key={module.name} className="flex items-center gap-4 border-b border-rule py-3 text-lg font-semibold">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-navy bg-white text-primary"><module.icon size={20} /></span>
                  <span className="flex-grow">{module.name}</span>
                  <span className="font-head text-primary">0{i + 1}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 font-semibold text-grey">ভর্তি ও বিস্তারিত জানতে</p>
            <a href="tel:+8801719800860" className="font-display text-4xl sm:text-5xl text-navy hover:text-primary">01719-800860</a>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <PosterTitle top="Innovative" bottom="Showcase" />
              <p className="mt-5 max-w-xl text-lg text-grey">A glimpse into the cutting-edge systems and products we&apos;ve engineered for clients worldwide.</p>
            </div>
            <Link href="/projects" className={`${btnOutline} self-start md:self-auto`}>Explore Portfolio <ArrowRight size={20} /></Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-busy={loading}>
            {loading
              ? [0, 1, 2].map((i) => <div key={i} className="h-[420px] rounded-[18px] border-2 border-rule bg-white" />)
              : featuredProjects.map((project) => <ProjectCard key={project.id || project.title} project={project} />)}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="pb-4 md:pb-20">
            <h2 className="font-display uppercase text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-normal">Let&apos;s build it together</h2>
            <p className="mt-6 max-w-2xl text-lg">
              Have a revolutionary idea in Robotics or IoT? Our team of experts is ready to help you engineer, prototype, and scale your vision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={btnSun}>Start Your Project <ArrowRight size={20} /></Link>
              <a href="https://wa.me/8801319759370" target="_blank" rel="noopener noreferrer" className={btnOutline}>Chat on WhatsApp <Phone size={20} /></a>
            </div>
          </div>
          <div data-art className="h-56 md:h-80 overflow-hidden flex justify-center">
            <Robot className="h-[125%] w-auto" />
          </div>
        </div>
      </section>
    </div>
  );
}
