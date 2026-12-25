"use client";

import { useEffect, useRef } from "react";
import { lazyScene } from "@/lib/scene3d";

/**
 * A live 3D model from `src/lib/three/models.ts`. The children are a flat drawing of the same thing:
 * shown while the 3D code loads and wherever WebGL is missing.
 */
export default function Scene3D({ scene, on = true, children, labels, className = "" }: { scene: string; on?: boolean; children?: React.ReactNode; labels?: React.ReactNode; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => lazyScene(host.current!), []);
  return (
    <div ref={host} data-scene={scene} data-on={on} className={`scene3d relative ${className}`}>
      <div data-flat className="h-full w-full">{children}</div>
      <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {labels}
    </div>
  );
}
