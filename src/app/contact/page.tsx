"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone, Mail } from "lucide-react";
import { BarList, PosterTitle, RobotTeam, SectionLabel, Swoosh, btnPrimary } from "@/components/ui/PosterArt";

const field = "mt-2 w-full rounded-xl border-2 border-navy bg-white p-4 text-ink placeholder-[#757c8b]";
const label = "block font-semibold text-navy";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/roboonbd@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...data, 
          "_subject": "New Project Proposal - Let's Build It Together",
          "_template": "table",
          "_captcha": "false"
        }),
      });

      if (response.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 5000);
        (e.target as HTMLFormElement).reset();
      } else {
        setError("Failed to send your idea. Please try again or call us directly.");
      }
    } catch (err) {
      setError("An error occurred. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
        <div className="lg:pr-14 lg:border-r-2 border-navy">
          <div className="w-fit">
            <PosterTitle as="h1" top="Let's build" bottom="it together" />
            <Swoosh className="mt-3 h-4 w-full text-navy" />
          </div>
          <p className="mt-6 max-w-lg text-lg text-ink">
            Have a groundbreaking project idea? Whether it&apos;s Robotics, Embedded Systems, or custom Software, we&apos;re here to turn your vision into reality.
          </p>

          <div className="mt-8 rounded-[18px] bg-navy p-5 sm:p-7 text-white">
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

          <h2 className="mt-10"><SectionLabel className="text-navy">Why build with us?</SectionLabel></h2>
          <BarList className="mt-5" itemClassName="text-lg sm:text-xl" items={["Multi-disciplinary Engineering", "End-to-End Prototyping", "Scalable Cloud & Software Integration"]} />
          <RobotTeam className="mt-10 h-32 w-auto hidden lg:block" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 lg:pl-14">
          <h2 className="text-3xl font-bold uppercase text-navy">Tell us your idea</h2>
          <label className={label}>
            Your Name
            <input name="name" required type="text" autoComplete="name" placeholder="Full Name" className={field} />
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>
              Email Address
              <input name="email" required type="email" autoComplete="email" placeholder="email@email.com" className={field} />
            </label>
            <label className={label}>
              Contact Number
              <input name="phone" required type="tel" autoComplete="tel" placeholder="+880..." className={field} />
            </label>
          </div>
          <label className={label}>
            Describe Your Project Idea
            <textarea name="idea" required placeholder="Tell us what you want to build..." className={`${field} min-h-[220px]`} />
          </label>

          {error && <p role="alert" className="font-medium text-red-700">{error}</p>}

          {sent ? (
            <p role="status" className="flex items-center gap-2 text-lg font-semibold text-primary"><CheckCircle2 size={24} /> Sent Successfully!</p>
          ) : (
            <button type="submit" disabled={loading} className={`${btnPrimary} disabled:opacity-60`}>
              {loading ? "Sending..." : "Submit Proposal"} <Send size={20} />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
