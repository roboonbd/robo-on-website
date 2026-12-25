import type { Metadata } from "next";
import { Phone } from "lucide-react";
import CourseRover from "@/components/course/CourseRover";
import CourseTrack from "@/components/course/CourseTrack";
import Scene3D from "@/components/ui/Scene3D";
import { wrap } from "@/components/ui/Brand";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Home Robotics Course | Robo On",
  description: "সিলেটে বাসায় বসেই রোবটিক্স শিখুন। ১৬টি ক্লাস, ২ মাসের হাতে-কলমে কোর্স।",
};

const facts: [IconName, string, string][] = [
  ["write", "১৬টি", "ক্লাস"],
  ["calendar", "২ মাস", "হাতে-কলমে কোর্স"],
  ["mentor", "ক্লাস ৪+", "যেকোনো বয়সের শিক্ষার্থী"],
  ["home", "সিলেট", "ক্লাস আপনার বাসায়"],
];
const included: [IconName, string, string][] = [
  ["mentor", "ব্যক্তিগত মেন্টরিং", "অভিজ্ঞ মেন্টর নিজে বাসায় এসে শেখাবেন।"],
  ["kit", "রোবটিক্স কিট অন্তর্ভুক্ত", "শেখার জন্য দরকারি কিট কোর্সের সাথেই থাকছে।"],
  ["build", "হাতে-কলমে শেখা", "নিজের হাতে সার্কিট, কোড আর রোবট বানিয়ে শিখবেন।"],
  ["home", "কোচিং সেন্টারের ঝামেলা নেই", "যাতায়াত ছাড়াই নিজের বাসায় ক্লাস।"],
];
const parts = [["battery", "ব্যাটারি"], ["controller", "কন্ট্রোলার"], ["sensor", "সেন্সর"]];
const h2 = "font-bangla text-4xl font-bold leading-[1.25] lg:text-5xl lg:leading-[1.2]";
const call = "inline-flex min-h-14 items-center gap-3 rounded-full px-7 py-3 text-lg font-semibold transition-colors";

export default function Course() {
  return (
    <div lang="bn" className="w-full font-bangla">
      <section className="overflow-hidden bg-[#dbe7fb] text-navy">
        <div className={`${wrap} grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10`}>
          <div className="relative z-10 pt-12 lg:pt-20 lg:pb-24">
            <h1 className="font-bangla text-5xl font-bold leading-[1.2] sm:text-6xl lg:text-7xl lg:leading-[1.15]">বাসায় বসেই রোবটিক্স শিখুন</h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">এবার সিলেটেই। অভিজ্ঞ মেন্টর আপনার বাসায় এসে হাতে-কলমে শেখাবেন, শেষে তৈরি হবে আপনার নিজের একটি রোবট।</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contact.coursePhoneHref} className={`${call} bg-primary text-white hover:bg-navy`}><Phone size={20} className="shrink-0" /> কল করুন <span className="font-sans whitespace-nowrap">{contact.coursePhone}</span></a>
              <a href="#modules" className={`${call} border border-navy/25 hover:border-navy hover:bg-white`}>কী কী শিখবেন</a>
            </div>
          </div>
          <Scene3D scene="rover" className="fade-edges aspect-[6/4.6] w-full lg:mb-6"
            labels={parts.map(([anchor, name]) => <span key={anchor} data-anchor={anchor} className="font-semibold text-navy"><span className={`absolute left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1 shadow-sm sm:text-lg ${anchor === "controller" ? "label-stem bottom-28 sm:bottom-36" : "bottom-10 sm:bottom-12"}`}>{name}</span></span>)}>
            <CourseRover labels className="w-full overflow-visible" />
          </Scene3D>
        </div>
      </section>

      <section className="bg-navy text-white">
        <dl className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-9 py-10 lg:grid-cols-4 lg:py-12`}>
          {facts.map(([icon, value, label]) => (
            <div key={label} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <SmartIcon name={icon} className="h-12 w-12 lg:h-14 lg:w-14" />
              <div className="flex flex-col-reverse"><dt className="text-lg leading-snug text-[#c9d8f2]">{label}</dt><dd className="text-3xl font-bold lg:text-4xl">{value}</dd></div>
            </div>
          ))}
        </dl>
      </section>

      <section id="modules" className={`${wrap} scroll-mt-20 pt-20 lg:pt-28`}>
        <div className="max-w-2xl lg:mx-auto lg:text-center">
          <h2 className={`${h2} text-navy`}>শুরু থেকে নিজের রোবট পর্যন্ত</h2>
          <p className="mt-4 text-xl leading-relaxed text-grey">সার্কিটের একদম শুরু থেকে ধাপে ধাপে ৭টি মডিউল। স্ক্রল করুন, রোবটটি আপনাকে পথ দেখাবে।</p>
        </div>
        <CourseTrack />
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${h2} text-navy`}>কোর্সের সাথে যা পাচ্ছেন</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(([icon, title, text]) => (
              <li key={title} className="rounded-[20px] bg-cream p-6 lg:p-7">
                <SmartIcon name={icon} className="h-14 w-14 text-primary" />
                <h3 className="mt-6 font-bangla text-2xl font-bold leading-snug text-navy">{title}</h3>
                <p className="mt-2 text-lg text-grey">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-10 gap-y-8 py-14 lg:py-16`}>
          <h2 className={h2}>ভর্তি ও বিস্তারিত জানতে কল করুন</h2>
          <a href={contact.coursePhoneHref} className={`${call} bg-white font-sans text-navy hover:bg-sun`}><Phone size={20} /> {contact.coursePhone}</a>
        </div>
      </section>
    </div>
  );
}
