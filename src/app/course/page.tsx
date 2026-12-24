import type { Metadata } from "next";
import { Check, Phone } from "lucide-react";
import { Robot, wrap } from "@/components/ui/Brand";
import { contact, courseModules } from "@/lib/content";

export const metadata: Metadata = {
  title: "Home Robotics Course | Robo On",
  description: "সিলেটে বাসায় বসেই রোবটিক্স শিখুন। ১৬টি ক্লাস, ২ মাসের হাতে-কলমে কোর্স।",
};

const facts = [["১৬টি", "ক্লাস"], ["২ মাস", "হাতে-কলমে কোর্স"], ["ক্লাস ৪+", "যেকোনো বয়সের শিক্ষার্থী"], ["সিলেট", "ক্লাস আপনার বাসায়"]];
const included = [
  ["ব্যক্তিগত মেন্টরিং", "অভিজ্ঞ মেন্টর নিজে বাসায় এসে শেখাবেন।"],
  ["রোবটিক্স কিট অন্তর্ভুক্ত", "শেখার জন্য দরকারি কিট কোর্সের সাথেই থাকছে।"],
  ["হাতে-কলমে শেখা", "নিজের হাতে সার্কিট, কোড আর রোবট বানিয়ে শিখবেন।"],
  ["কোচিং সেন্টারের ঝামেলা নেই", "যাতায়াত ছাড়াই নিজের বাসায় ক্লাস।"],
];
const h2 = "font-bangla text-4xl font-bold leading-[1.25] lg:text-5xl lg:leading-[1.2]";

export default function Course() {
  const call = "mt-8 inline-flex min-h-14 items-center gap-3 rounded-full px-7 py-3 text-lg font-semibold transition-colors";
  return (
    <div lang="bn" className="w-full font-bangla">
      <section className="overflow-hidden bg-sun text-navy">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}>
          <div className="pt-14 pb-6 lg:py-24">
            <p lang="en" className="font-sans font-semibold">Home Robotics Course</p>
            <h1 className="mt-3 font-bangla text-5xl font-bold leading-[1.2] sm:text-6xl lg:text-7xl lg:leading-[1.15]">বাসায় বসেই রোবটিক্স শিখুন</h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">এবার সিলেটেই। অভিজ্ঞ মেন্টর আপনার বাসায় এসে হাতে-কলমে শেখাবেন, শেষে তৈরি হবে আপনার নিজের একটি রোবট।</p>
            <a href={contact.coursePhoneHref} className={`${call} bg-navy text-white hover:bg-primary`}><Phone size={20} className="shrink-0" /> কল করুন <span className="font-sans whitespace-nowrap">{contact.coursePhone}</span></a>
          </div>
          <div className="relative h-64 sm:h-80 lg:h-auto"><Robot className="absolute left-1/2 top-0 h-[125%] w-auto -translate-x-1/2 lg:top-12 lg:h-full" /></div>
        </div>
      </section>

      <section className="border-b border-rule bg-white">
        <dl className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4`}>
          {facts.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-lg text-grey">{label}</dt><dd className="text-3xl font-bold text-navy lg:text-4xl">{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className={`${wrap} grid gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20 lg:py-28`}>
        <div>
          <h2 className={`${h2} text-navy`}>কোর্সে যা শিখবেন</h2>
          <p className="mt-4 text-xl leading-relaxed text-grey">সার্কিটের একদম শুরু থেকে নিজের কার্যকর রোবট পর্যন্ত, ধাপে ধাপে ৭টি মডিউল।</p>
        </div>
        <ol className="border-t border-rule">
          {courseModules.map((module, i) => (
            <li key={module} className="flex items-baseline gap-6 border-b border-rule py-5">
              <span className="w-8 shrink-0 text-2xl font-bold text-primary">{"১২৩৪৫৬৭"[i]}</span>
              <span className="text-xl font-semibold text-navy lg:text-2xl">{module}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${h2} text-navy`}>কোর্সের সাথে যা পাচ্ছেন</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {included.map(([title, text]) => (
              <li key={title} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white"><Check size={18} strokeWidth={3} /></span>
                <div><h3 className="font-bangla text-2xl font-bold text-navy">{title}</h3><p className="mt-1 text-lg text-grey">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-10 py-14 lg:py-16`}>
          <h2 className={h2}>ভর্তি ও বিস্তারিত জানতে কল করুন</h2>
          <a href={contact.coursePhoneHref} className={`${call} bg-white font-sans text-navy hover:bg-sun lg:mt-0`}><Phone size={20} /> {contact.coursePhone}</a>
        </div>
      </section>
    </div>
  );
}
