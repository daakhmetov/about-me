"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type DemoVideoProps = {
  video: Project["video"];
  label: string;
  labels: { pause: string; play: string };
  className?: string;
};

/**
 * A muted, looping screen recording. It plays only when the visitor allows motion,
 * and the button pauses it (anything moving for over 5 seconds needs a pause control).
 */
export function DemoVideo({ video, label, labels, className }: DemoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, [video.src]);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().then(() => setPlaying(true), () => undefined);
    else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <div className={cn("relative", className)}>
      <video
        ref={ref}
        key={video.src}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block h-auto w-full bg-muted"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/75"
      >
        {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
      </button>
    </div>
  );
}
