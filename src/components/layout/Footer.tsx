import Link from "next/link";
import { Facebook, Mail, Phone } from "lucide-react";

const services = [
  ["Embedded Systems", "embedded"],
  ["Robotics", "robotics"],
  ["PCB Design", "pcb"],
  ["3D Design", "3d"],
  ["App & Web Dev", "software"],
  ["IoT Projects", "iot"],
];

const company = [
  ["About Us", "/about"],
  ["Projects", "/projects"],
  ["Home Robotics Course", "/#course"],
  ["Contact", "/contact"],
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/share/18T88T3vcP/", icon: Facebook },
  { label: "Email", href: "mailto:roboonbd@gmail.com", icon: Mail },
  { label: "WhatsApp", href: "https://wa.me/8801319759370", icon: Phone },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t-2 border-navy bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <img src="/robo-on-website/logo.png" alt="Robo On" className="h-24 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-grey">
              Empowering innovation through Embedded Systems, Robotics, PCB Design, and cutting-edge software solutions.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-navy">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="font-bold uppercase tracking-[0.16em] text-navy mb-4">Services</h3>
            <ul className="space-y-2.5 text-ink">
              {services.map(([name, id]) => (
                <li key={id}><Link href={`/services#${id}`} className="hover:text-primary hover:underline underline-offset-4">{name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="font-bold uppercase tracking-[0.16em] text-navy mb-4">Company</h3>
            <ul className="space-y-2.5 text-ink">
              {company.map(([name, href]) => (
                <li key={href}><Link href={href} className="hover:text-primary hover:underline underline-offset-4">{name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-rule pt-6 text-sm text-grey md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} RoboON. All rights reserved.</p>
          <p>
            <a href="https://wa.me/8801319759370" className="hover:text-primary">+880 1319-759370</a>
            <span className="mx-2 text-primary">●</span>
            <a href="mailto:roboonbd@gmail.com" className="hover:text-primary">roboonbd@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
