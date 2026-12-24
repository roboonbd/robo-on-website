"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User as UserIcon, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, role } = useAuth();
  const pathname = usePathname();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  const accountHref = role === "admin" ? "/admin" : "/dashboard";
  const accountLabel = role === "admin" ? "Admin Panel" : "My Dashboard";
  const displayName = role === "admin" ? "System Admin" : user?.displayName || user?.email?.split("@")[0];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-navy bg-cream">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex-shrink-0" onClick={() => setIsOpen(false)}>
          <img src="/robo-on-website/logo.png" alt="Robo On home" className="h-16 w-auto" />
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`font-head font-semibold uppercase tracking-[0.12em] py-2 border-b-[3px] transition-colors hover:text-primary ${
                isActive(link.href) ? "border-primary text-primary" : "border-transparent text-navy"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <span className="max-w-[140px] truncate text-sm font-semibold text-navy pr-1">{displayName}</span>
                <Link href={accountHref} title={accountLabel} aria-label={accountLabel}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-navy">
                  <UserIcon size={20} />
                </Link>
                <button onClick={() => signOut(auth)} title="Sign Out" aria-label="Sign Out"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy bg-white text-navy transition-colors hover:bg-navy hover:text-white">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link href="/login" className="rounded-full bg-primary px-6 py-2.5 font-semibold text-white transition-colors hover:bg-navy">
                Sign In
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-expanded={isOpen}
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy bg-white text-navy"
          >
            <span className="sr-only">{isOpen ? "Close main menu" : "Open main menu"}</span>
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-rule bg-cream px-4 sm:px-6 pb-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block border-b border-rule py-4 font-head text-2xl font-bold uppercase ${isActive(link.href) ? "text-primary" : "text-navy"}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3 md:hidden">
            {user ? (
              <>
                <p className="text-sm text-grey">Signed in as <span className="font-semibold text-navy break-words">{user.displayName || user.email}</span></p>
                <Link href={accountHref} onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-semibold text-white">
                  <UserIcon size={20} /> {accountLabel}
                </Link>
                <button onClick={() => { signOut(auth); setIsOpen(false); }} className="flex items-center justify-center gap-2 rounded-full border-2 border-navy bg-white py-3.5 font-semibold text-navy">
                  <LogOut size={20} /> Sign Out
                </button>
              </>
            ) : (
              <Link href="/login" onClick={() => setIsOpen(false)} className="rounded-full bg-primary py-3.5 text-center font-semibold text-white">
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
