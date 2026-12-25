"use client";

import Link from "next/link";
import { useState } from "react";
import { RobotStill, btnLight, btnQuietDark } from "@/components/ui/Brand";
import { LcdTyping } from "@/components/ui/Lcd";
import Scene3D from "@/components/ui/Scene3D";

/** First screen: the robot in front of the name, looking at the visitor's pointer. The switch cuts its power. */
export default function HeroScene() {
  const [on, setOn] = useState(true);
  return (
    <section data-power data-on={on} className="bench relative overflow-hidden bg-gradient-to-b from-[#0d50bb] to-primary text-white lg:h-[calc(100svh-5rem)] lg:max-h-[900px] lg:min-h-[620px]">
      <div className="relative h-[46svh] max-h-[560px] min-h-[340px] lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
        <p aria-hidden="true" className="absolute inset-x-0 top-[6%] whitespace-nowrap text-center font-head text-[26.5vw] font-bold leading-none tracking-tight text-white/[0.17] lg:top-[3%] lg:text-[min(27vw,58svh)]">ROBO ON</p>
        <Scene3D scene="hero" on={on} className="hero-stage h-full w-full lg:!absolute lg:inset-0"><RobotStill name="hero" /></Scene3D>

        <div className="glass absolute bottom-3 left-4 w-[42%] max-w-[210px] rounded-[18px] p-2.5 lg:bottom-[9%] lg:left-[33.5%] lg:w-[200px] lg:p-3">
          <LcdTyping className="w-full rounded-md" />
        </div>
        <div className="glass absolute bottom-3 right-4 flex items-center gap-3 rounded-[18px] p-3 lg:bottom-[15%] lg:right-[31.5%] lg:p-4">
          <span className="hidden font-head text-lg font-semibold sm:inline">Power</span>
          <button type="button" role="switch" aria-checked={on} aria-label="Robot power" onClick={() => setOn(!on)}
            className="hero-switch relative flex h-14 w-28 shrink-0 items-center rounded-full border-[3px] border-navy bg-white font-head text-xl font-bold text-navy">
            <span data-label className="absolute">{on ? "ON" : "OFF"}</span>
            <span className="hero-knob absolute h-10 w-10 rounded-full border-[3px] border-navy" />
          </button>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto flex h-full max-w-[1500px] flex-col justify-end gap-5 px-4 pb-12 pt-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-[4.5%] lg:pt-0 [&_a]:pointer-events-auto">
        <h1 className="font-head text-[2.75rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:w-[31%] lg:self-end lg:text-[clamp(2.75rem,4.3vw,4.25rem)]">Your Idea, Built And Switched On.</h1>
        <div className="lg:w-[27%]">
          <p className="text-lg">University, capstone and science fair projects, plus robots, IoT devices, circuit boards and software. We build it with you.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className={btnLight}>Start A Project</Link>
            <Link href="/project-services" className={btnQuietDark}>See Project Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
