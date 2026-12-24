"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, ArrowLeft, ArrowRight, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { RobotTeam, SectionLabel, btnSun } from "@/components/ui/PosterArt";

const roundBtn = "flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy bg-white text-navy transition-colors hover:bg-primary hover:text-white";

export default function ProjectDetailsClient({ project }: { project: any }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const nextImage = () => {
    if (project.images && project.images.length > 0) {
      setActiveImageIndex((prev) => (prev + 1) % project.images.length);
    }
  };

  const prevImage = () => {
    if (project.images && project.images.length > 0) {
      setActiveImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
    }
  };

  const hasImages = project.images && project.images.length > 0;

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Link href="/projects" className="inline-flex items-center gap-2 py-2 font-semibold text-navy hover:text-primary">
          <ArrowLeft size={20} /> All projects
        </Link>
        <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-head text-lg font-semibold uppercase tracking-[0.14em]">
          <span className="text-primary">{project.category}</span>
          <span className="flex items-center gap-2 text-grey">
            <span className={`h-3 w-3 rounded-full ${project.status === "Completed" ? "bg-green-600" : "bg-sun"}`} />
            {project.status || "Active"}
          </span>
        </p>
        <h1 className="mt-3 font-display uppercase tracking-normal leading-[1.08] text-navy text-4xl sm:text-6xl lg:text-7xl">{project.title}</h1>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <div className="relative overflow-hidden rounded-[18px] border-2 border-navy bg-sand">
              {hasImages ? (
                <img src={project.images[activeImageIndex]} alt={project.title} className="h-[320px] sm:h-[480px] lg:h-[560px] w-full object-contain" fetchPriority="high" />
              ) : (
                <div className="flex h-[320px] items-center justify-center text-navy/30"><Cpu size={72} /></div>
              )}
              {hasImages && (
                <button onClick={() => setIsFullScreen(true)} className={`${roundBtn} absolute bottom-4 right-4`} aria-label="View Fullscreen">
                  <Maximize2 size={20} />
                </button>
              )}
              {hasImages && project.images.length > 1 && (
                <>
                  <button onClick={prevImage} aria-label="Previous image" className={`${roundBtn} absolute left-4 top-1/2 -translate-y-1/2`}><ChevronLeft size={26} /></button>
                  <button onClick={nextImage} aria-label="Next image" className={`${roundBtn} absolute right-4 top-1/2 -translate-y-1/2`}><ChevronRight size={26} /></button>
                </>
              )}
            </div>
            {hasImages && project.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {project.images.map((img: string, idx: number) => (
                  <button key={idx} onClick={() => setActiveImageIndex(idx)} aria-label={`Show image ${idx + 1}`}
                    className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-[3px] ${activeImageIndex === idx ? "border-primary" : "border-rule"}`}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="self-start rounded-[18px] bg-navy p-7 text-white">
            <h2 className="text-3xl font-bold uppercase">Interested?</h2>
            <p className="mt-3 text-[#c9d8f2]">We can help you build something similar or entirely custom for your business.</p>
            <Link href="/contact" className={`${btnSun} mt-6 w-full`}>Request a Consultation <ArrowRight size={20} /></Link>
            <div className="mt-8 rounded-xl bg-cream p-4"><RobotTeam className="mx-auto w-full max-w-[220px]" /></div>
          </aside>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <section>
            <h2><SectionLabel className="text-navy">Project Overview</SectionLabel></h2>
            <p className="mt-5 whitespace-pre-wrap text-lg leading-relaxed text-ink">{project.description}</p>
          </section>
          {project.technicalDescription && (
            <section>
              <h2><SectionLabel className="text-navy">Technical Implementation</SectionLabel></h2>
              <p className="mt-5 whitespace-pre-wrap break-words rounded-[18px] border-2 border-navy bg-white p-6 text-ink">{project.technicalDescription}</p>
            </section>
          )}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 md:p-6 z-[220] bg-black/60 backdrop-blur-md border-b border-white/10">
              <span className="text-sm font-mono text-white/70 bg-white/5 px-3 py-1 rounded-full">
                {activeImageIndex + 1} / {project.images?.length || 0}
              </span>
              <button 
                onClick={() => setIsFullScreen(false)} 
                className="p-2 bg-white/10 hover:bg-primary hover:text-white rounded-full transition-all text-white cursor-pointer"
              >
                <X size={32} />
              </button>
            </div>
            
            {/* Modal Content - Scrollable */}
            <div className="flex-grow overflow-y-auto overflow-x-hidden p-4 md:p-12 scroll-smooth">
               <div className="relative w-full max-w-5xl mx-auto flex items-start justify-center min-h-full py-8 md:py-12">
                 <button 
                   onClick={(e) => { e.stopPropagation(); prevImage(); }} 
                   className="fixed left-4 top-1/2 -translate-y-1/2 z-[230] p-4 bg-black/60 hover:bg-primary hover:text-white rounded-full transition-all text-white border border-white/10 backdrop-blur-md active:scale-90 hidden md:flex"
                 >
                   <ChevronLeft size={48} />
                 </button>
                 
                 <motion.img 
                   key={activeImageIndex}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   drag="x"
                   dragConstraints={{ left: 0, right: 0 }}
                   dragElastic={0.2}
                   onDragEnd={(_, info) => {
                     const swipeThreshold = 50;
                     if (info.offset.x < -swipeThreshold) {
                       nextImage();
                     } else if (info.offset.x > swipeThreshold) {
                       prevImage();
                     }
                   }}
                   src={project.images[activeImageIndex]} 
                   className="w-full h-auto max-w-full shadow-[0_20px_80px_rgba(0,0,0,0.9)] rounded-2xl ring-1 ring-white/10 cursor-grab active:cursor-grabbing touch-none"
                   onClick={(e) => e.stopPropagation()}
                 />

                 <button 
                   onClick={(e) => { e.stopPropagation(); nextImage(); }} 
                   className="fixed right-4 top-1/2 -translate-y-1/2 z-[230] p-4 bg-black/60 hover:bg-primary hover:text-white rounded-full transition-all text-white border border-white/10 backdrop-blur-md active:scale-90 hidden md:flex"
                 >
                   <ChevronRight size={48} />
                 </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
