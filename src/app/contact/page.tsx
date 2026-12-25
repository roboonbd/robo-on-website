"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Facebook, Mail, MessageCircle } from "lucide-react";
import { btnPrimary, pageTitle, wrap } from "@/components/ui/Brand";
import { contact, projectServices, services } from "@/lib/content";

const field = "mt-2 w-full rounded-xl border border-navy/40 bg-white p-3.5 font-normal text-ink placeholder-[#757c8b]";
const label = "block font-semibold text-navy";

const engineering = services.map((s) => ({ id: s.id as string, title: s.title }));
const topicGroups = [
  // 3D and software are listed once, under engineering
  { title: "Project services", topics: projectServices.flatMap((g) => g.items).map((s) => ({ id: s.topic, title: s.title })).filter((t) => !engineering.some((e) => e.id === t.id)) },
  { title: "Engineering", topics: [...engineering, { id: "other", title: "Something else" }] },
];
const topics = topicGroups.flatMap((g) => g.topics);

const channels = [
  { icon: MessageCircle, name: "WhatsApp or call", value: contact.phone, href: contact.whatsapp },
  { icon: Mail, name: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Facebook, name: "Facebook", value: "Robo On", href: contact.facebook },
];

export default function ContactPage() {
  const [topic, setTopic] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Links from the services page arrive with the topic already chosen
  useEffect(() => {
    const wanted = topics.find((t) => t.id === new URLSearchParams(window.location.search).get("service"));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted) setTopic(wanted.title);
  }, []);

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
    <div className={`${wrap} grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20 lg:py-20`}>
      <div>
        <h1 className={pageTitle}>Tell us what you want to build</h1>
        <p className="mt-6 max-w-lg text-lg text-ink">Share as much or as little as you know. If you already have a sketch, circuit or parts list, mention it and we will ask for it.</p>
        <ul className="mt-10 border-t border-rule">
          {channels.map(({ icon: Icon, name, value, href }) => (
            <li key={name} className="border-b border-rule">
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-5 py-5">
                <Icon size={26} className="shrink-0 text-primary" />
                <span>
                  <span className="block text-grey">{name}</span>
                  <span className="block text-xl font-semibold text-navy group-hover:text-primary">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6 self-start rounded-[24px] p-6 sm:p-10">
        <fieldset>
          <legend className={label}>What do you need?</legend>
          {topicGroups.map((group) => (
            <div key={group.title} className="mt-4">
              <p className="text-grey">{group.title}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {group.topics.map((t) => (
              <label key={t.id} className="flex min-h-11 cursor-pointer items-center rounded-full border border-navy/30 px-4 text-navy transition-colors hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary">
                <input type="radio" name="service" value={t.title} checked={topic === t.title} onChange={() => setTopic(t.title)} className="sr-only" />
                {t.title}
              </label>
            ))}
          </div>
            </div>
          ))}
        </fieldset>
        <label className={label}>
          Your name
          <input name="name" required type="text" autoComplete="name" className={field} />
        </label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className={label}>
            Email
            <input name="email" required type="email" autoComplete="email" className={field} />
          </label>
          <label className={label}>
            Phone or WhatsApp
            <input name="phone" required type="tel" autoComplete="tel" placeholder="+880" className={field} />
          </label>
        </div>
        <label className={label}>
          About your project
          <textarea name="idea" required placeholder="What should it do, and when do you need it?" className={`${field} min-h-[160px]`} />
        </label>

        {error && <p role="alert" className="font-medium text-red-700">{error}</p>}

        {sent ? (
          <p role="status" className="flex items-center gap-2 text-lg font-semibold text-primary"><CheckCircle2 size={24} /> Message sent. We will get back to you.</p>
        ) : (
          <button type="submit" disabled={loading} className={`${btnPrimary} w-full disabled:opacity-60 sm:w-auto`}>
            {loading ? "Sending..." : "Send message"}
          </button>
        )}
      </form>
    </div>
  );
}
