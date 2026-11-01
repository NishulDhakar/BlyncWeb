'use client';

import { useRef, useState, useEffect } from "react";
import GameShell from "@/games/shell/GameShell";

interface BrainGamePlayerProps {
  title: string;
  iframeUrl: string;
  description?: string;
}

/** Third-party boards keep their original visuals inside the shared arena. */
export default function BrainGamePlayer({ title, iframeUrl, description }: BrainGamePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(500);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => setContainerWidth(container.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const gameWidth = 500;
  const gameHeight = 620;
  const scale = Math.min(1, containerWidth / gameWidth);
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return <GameShell slug={slug} title={title} wide>
    {description && <p className="text-sm leading-6 text-muted-foreground">{description}</p>}
    <div ref={containerRef} className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card" style={{ height: `${gameHeight * scale}px` }}>
      <div className="absolute left-1/2 origin-top" style={{ width: gameWidth, height: gameHeight, transform: `translateX(-50%) scale(${scale})` }}>
        <iframe src={iframeUrl} title={title} className="h-full w-full border-0 bg-white" allow="fullscreen" loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups" />
      </div>
    </div>
  </GameShell>;
}
