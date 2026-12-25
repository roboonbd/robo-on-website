import Link from "next/link";
import { contact, projectServices, services } from "@/lib/content";

const company = [
  ["Our Work", "/projects"],
  ["Robotics Course", "/course"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Sign In", "/login"],
];

const link = "inline-block py-1 transition-colors hover:text-white hover:underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-navy text-[#c9d8f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <img src="/robo-on-website/logo.png" alt="Robo On home" className="h-20 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-5 max-w-xs">Student projects, robots, IoT devices, circuit boards and the software that runs them.</p>
          </div>
          <nav aria-label="Project services">
            <h2 className="font-sans font-semibold text-white">Project Services</h2>
            <ul className="mt-3 space-y-1">
              {projectServices.flatMap((group) => group.items).map((item) => <li key={item.topic}><Link href={`/project-services#${item.topic}`} className={link}>{item.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Engineering">
            <h2 className="font-sans font-semibold text-white">Engineering</h2>
            <ul className="mt-3 space-y-1">
              {services.map((service) => <li key={service.id}><Link href={`/services#${service.id}`} className={link}>{service.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="font-sans font-semibold text-white">Company</h2>
            <ul className="mt-3 space-y-1">
              {company.map(([name, href]) => <li key={href}><Link href={href} className={link}>{name}</Link></li>)}
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-sans font-semibold text-white">Talk To Us</h2>
            <ul className="mt-3 space-y-1">
              <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></li>
              <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className={link}>Facebook</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-sm">&copy; {new Date().getFullYear()} Robo On. All rights reserved.</p>
      </div>
    </footer>
  );
}
