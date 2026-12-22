"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Music2 } from "lucide-react";

export default function Music() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/music/game.mp3");
      audioRef.current.loop = true;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Audio play error:", err);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      title={isPlaying ? "Stop music" : "Play music"}
      aria-label={isPlaying ? "Stop music" : "Play music"}
      aria-pressed={isPlaying}
      className={cn("flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isPlaying ? "text-primary" : "text-muted-foreground")}
    >
      <Music2 size={16} aria-hidden="true" />
    </button>
  );
}
