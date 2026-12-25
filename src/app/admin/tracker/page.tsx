"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** The tracker is now part of the Projects page; this keeps old links and bookmarks working. */
export default function AdminTracker() {
  const router = useRouter();
  useEffect(() => router.replace("/admin/finances"), [router]);
  return <p className="py-12 text-center text-sm text-grey">Opening Projects…</p>;
}
