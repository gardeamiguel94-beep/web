"use client";
import { useEffect } from "react";
import Lenis from "lenis";

// Scroll suave tipo Apple. Se desactiva si el usuario pidió reducir movimiento.
export default function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let raf = 0;
    const start = () => {
      if (mq.matches || lenis) return;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
    start();
    const onChange = () => (mq.matches ? stop() : start());
    mq.addEventListener("change", onChange);
    return () => { mq.removeEventListener("change", onChange); stop(); };
  }, []);
  return null;
}
