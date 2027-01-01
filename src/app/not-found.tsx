import type { Metadata } from "next";
import Link from "next/link";
import RescueLink from "@/components/layout/RescueLink";
import { btnPrimary, btnQuiet, pageTitle, wrap } from "@/components/ui/Brand";

export const metadata: Metadata = { title: "Page Not Found | Robo On" };

export default function NotFound() {
  return (
    <div className={`${wrap} py-20 lg:py-28`}>
      <RescueLink />
      <h1 className={pageTitle}>Page Not Found</h1>
      <p className="mt-6 max-w-xl text-lg text-ink">This page has moved or the link is not complete. You can carry on from here.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className={btnPrimary}>Go To Home</Link>
        <Link href="/projects" className={btnQuiet}>See Our Projects</Link>
        <Link href="/contact" className={btnQuiet}>Contact Us</Link>
      </div>
    </div>
  );
}
