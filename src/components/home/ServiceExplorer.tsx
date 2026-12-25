"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { ServiceArt, TextLink } from "@/components/ui/Brand";
import { SmartIcon } from "@/components/ui/SmartIcon";
import { services } from "@/lib/content";

export default function ServiceExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div data-explorer className="lg:relative lg:min-h-[590px] lg:pr-[60%]">
      {services.map((service, i) => {
        const open = i === active;
        return (
          <div key={service.id} data-item data-open={open} className="group/item border-b border-rule">
            <button type="button" aria-expanded={open} aria-controls={`panel-${service.id}`} onClick={() => setActive(i)}
              className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-xl font-semibold text-navy/65 transition-colors hover:text-navy group-data-[open=true]/item:text-primary lg:min-h-[97px] lg:text-2xl">
              <span className="flex items-center gap-4 lg:gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#eef3fc] text-navy transition-colors group-data-[open=true]/item:bg-primary group-data-[open=true]/item:text-white"><SmartIcon name={service.id} className="h-8 w-8" /></span>
                {service.title}
              </span>
              <ChevronDown size={22} className="shrink-0 transition-transform group-data-[open=true]/item:rotate-180 lg:-rotate-90 lg:group-data-[open=true]/item:-rotate-90" />
            </button>
            <div id={`panel-${service.id}`} hidden={!open} className="pb-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] lg:pb-0">
              <div className="flex h-full flex-col overflow-hidden rounded-[24px] bg-cream">
                <ServiceArt id={service.id} className="h-52 py-4 lg:h-[300px] lg:py-6" />
                <div className="p-6 lg:p-8">
                  <p className="text-lg text-ink">{service.description}</p>
                  <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-navy"><Check size={18} strokeWidth={3} className="shrink-0 text-primary" />{feature}</li>
                    ))}
                  </ul>
                  <div className="mt-4"><TextLink href={`/services#${service.id}`}>See Full Service</TextLink></div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
