"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content";
import { site } from "@/content/site";
import Reveal from "./Reveal";
import { Title } from "./ui";

/**
 * Home: "The technology". A slot for the studio film that shows the robot's components.
 * Until site.technologyVideo is set, a studio still fills the frame, so the section never looks unfinished.
 * The film plays muted when it scrolls into view and has a pause control; it shows its poster for reduced motion.
 */
export default function TechnologySection({ t }: { t: Dict["technology"] }) {
  const film = site.technologyVideo;
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = box.current;
    const v = video.current;
    if (!film || !el || !v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            v.src = film.src;
            loaded = true;
          }
          if (!userPaused.current) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [film]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <section className="section section--black tech" aria-labelledby="tech-title">
      <div className="container">
        <Reveal>
          <Title lines={t.title} accentFrom={t.accentFrom} id="tech-title" />
        </Reveal>
        <Reveal className="tech__frame" delay={100}>
          <div ref={box} className="tech__media">
            {film ? (
              <>
                <video
                  ref={video}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={film.poster}
                  aria-label={t.videoLabel}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />
                <button type="button" className="tech__toggle" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
                  {playing ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /></svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
                  )}
                </button>
              </>
            ) : (
              <Image src="/images/r4x4-studio-rear.webp" alt={t.imageAlt} fill sizes="(max-width: 1400px) 100vw, 1300px" />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
