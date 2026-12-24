"use client";

import { useEffect, useState } from "react";
import { LcdTyping } from "./Lcd";

/** Shows the Robo ON display while the site loads. It is part of the static HTML, so it is there from the first paint. */
export default function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    // Long enough to read once per visit, short on later page loads
    let seen = false;
    try {
      seen = sessionStorage.getItem("roboon-splash") === "1";
      sessionStorage.setItem("roboon-splash", "1");
    } catch {}
    const wait = Math.max(0, (seen ? 700 : 2200) - performance.now());
    let timer: ReturnType<typeof setTimeout>;
    const leave = () => {
      timer = setTimeout(() => {
        setPhase("leave");
        timer = setTimeout(() => setPhase("gone"), 450);
      }, wait);
    };
    if (document.readyState === "complete") leave();
    else window.addEventListener("load", leave, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", leave);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div data-splash data-leave={phase === "leave"} role="status" onClick={() => setPhase("gone")} className="splash fixed inset-0 z-[9000] flex items-center justify-center bg-navy px-5">
      <LcdTyping className="w-full max-w-[600px]" />
      <span className="sr-only">Robo On is loading</span>
    </div>
  );
}
