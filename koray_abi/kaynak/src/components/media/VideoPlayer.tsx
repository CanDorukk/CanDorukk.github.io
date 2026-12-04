"use client";

import { useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/base-path";

/** Demo 6 video kontrolleri (bkz. VerticalVideo). */
const fmt = (t: number) => {
  const s = Math.max(0, Math.floor(t || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const barBtn =
  "flex h-8 w-6 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0";

export function VideoPlayer({
  src,
  poster,
  width,
  height,
  label,
}: {
  src: string;
  poster?: string;
  width: number;
  height: number;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [idle, setIdle] = useState(false);

  useEffect(() => () => clearTimeout(idleTimer.current), []);

  const wake = () => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2500);
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused || v.ended) void v.play().catch(() => {});
    else v.pause();
  };

  const seekTo = (t: number) => {
    const v = ref.current;
    if (!v || !duration) return;
    v.currentTime = Math.min(duration, Math.max(0, t));
    setTime(v.currentTime);
  };

  const seekPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seekTo(((e.clientX - r.left) / r.width) * duration);
  };

  const fullscreen = () => {
    const el = box.current;
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el?.requestFullscreen) void el.requestFullscreen();
    else v?.webkitEnterFullscreen?.(); // iOS Safari: yalnızca video tam ekran olabilir
  };

  const pct = duration ? (time / duration) * 100 : 0;
  const hideBar = playing && idle;

  return (
    <div
      ref={box}
      className="group absolute inset-0 bg-black"
      onPointerMove={wake}
      onPointerDown={wake}
      onKeyDown={wake}
    >
      <video
        ref={ref}
        className="block h-full w-full cursor-pointer bg-black object-contain"
        src={withBase(src)}
        poster={poster ? withBase(poster) : undefined}
        width={width}
        height={height}
        playsInline
        preload="none"
        aria-label={label}
        onClick={toggle}
        onPlay={(e) => {
          setPlaying(true);
          wake();
          for (const other of document.querySelectorAll("video"))
            if (other !== e.currentTarget) other.pause();
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />

      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${label} – oynat`}
          className="absolute inset-0 m-auto flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-full border-2 border-accent bg-black/45 p-0 hover:bg-black/70"
        >
          <span className="ml-[5px] h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-accent" />
        </button>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/65 px-3 py-1 text-[12px] text-white transition-opacity duration-300 group-focus-within:opacity-100 ${hideBar ? "opacity-0" : "opacity-100"}`}
      >
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Duraklat" : "Oynat"}
          className={`${barBtn} text-accent hover:text-white`}
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden fill="currentColor">
              <rect x="1" y="0" width="3.5" height="12" />
              <rect x="7.5" y="0" width="3.5" height="12" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden fill="currentColor">
              <path d="M1 0l11 6-11 6z" />
            </svg>
          )}
        </button>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Video ilerlemesi"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration) || 0}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${fmt(time)} / ${fmt(duration)}`}
          className="flex h-8 min-w-10 flex-1 cursor-pointer items-center"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            seekPointer(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) seekPointer(e);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") seekTo(time + 5);
            else if (e.key === "ArrowLeft") seekTo(time - 5);
            else if (e.key === "Home") seekTo(0);
            else if (e.key === "End") seekTo(duration);
            else return;
            e.preventDefault();
          }}
        >
          <div className="h-[3px] w-full bg-white/30">
            <div className="h-[3px] bg-accent" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <span className="shrink-0 tabular-nums">{fmt(time)}</span>
        <button
          type="button"
          onClick={() => {
            if (ref.current) ref.current.muted = !ref.current.muted;
          }}
          aria-label={muted ? "Sesi aç" : "Sesi kapat"}
          className={`${barBtn} text-white hover:text-accent`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" stroke="none" />
            {muted ? (
              <path d="M11 6l4 4M15 6l-4 4" />
            ) : (
              <path d="M11 5.5a3.5 3.5 0 010 5M12.8 3.5a6 6 0 010 9" />
            )}
          </svg>
        </button>
        <button
          type="button"
          onClick={fullscreen}
          aria-label="Tam ekran"
          title="Tam ekran"
          className="shrink-0 cursor-pointer border border-[#6f7173] bg-transparent px-[7px] py-[3px] text-[11px] text-white hover:border-accent hover:text-accent"
        >
          ⛶
        </button>
      </div>
    </div>
  );
}
