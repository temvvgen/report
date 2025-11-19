"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import cashierClose from '../../../public/assets/cashierOpen.png';
import logo from '../../../public/assets/logo.jpg';

/**
 * ParallaxScrollDemo
 * - Drop this component into any Next.js page.
 * - Uses TailwindCSS for layout and Framer Motion for parallax.
 * - Replace the sample images with your own assets.
 */
export default function ParallaxScrollDemo() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <HeroParallax />
      <SplitParallax />
      <StackedCardsParallax />
      <Footer />
    </main>
  );
}

/**
 * Section 1: Full-bleed hero with layered parallax background
 */
function HeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Foreground title moves slower; bg layers move at different rates
  const yClouds = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yMount = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const opacityShade = useTransform(scrollYProgress, [0, 1], [0.2, 0.5]);

  return (
    <section ref={ref} className="relative h-[120vh] overflow-hidden">
      {/* background color + subtle grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-zinc-950" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Mountains layer (moves a bit) */}
      <motion.div style={{ y: yMount }} className="pointer-events-none absolute -bottom-10 left-0 right-0 flex justify-center">
        <Image
          src={logo}
          alt="mountain"
          width={1600}
          height={800}
          className="opacity-80 select-none"
          priority
        />
      </motion.div>

      {/* Clouds layer (moves more) */}
      <motion.div style={{ y: yClouds }} className="pointer-events-none absolute top-0 left-0 right-0 flex justify-center">
        <Image
          src={cashierClose}
          alt="clouds"
          width={1920}
          height={600}
          className="opacity-60 select-none"
          priority
        />
      </motion.div>

      {/* Darken as you scroll */}
      <motion.div style={{ opacity: opacityShade }} className="absolute inset-0 bg-black" />

      {/* Title */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <motion.h1 style={{ y: yTitle }} className="text-4xl sm:text-6xl font-extrabold tracking-tight text-center">
          Parallax Scroll <span className="text-zinc-300">Demo</span>
        </motion.h1>
      </div>
    </section>
  );
}

/**
 * Section 2: Split layout — left text column scrolls normally,
 * right image is sticky and moves with parallax for that elegant reveal.
 */
function SplitParallax() {
  const stickyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stickyRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold">Sticky Split Parallax</h2>
        <p className="mt-2 text-zinc-400">Text on the left, image on the right with a gentle parallax.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left column — content */}
        <div className="space-y-8 text-zinc-300 leading-relaxed">
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam, repellat! Expedita asperiores vitae hic
              reiciendis deserunt autem similique ad numquam repellendus doloremque quasi? Asperiores dolor soluta sit
              voluptatum consequuntur illum.
            </p>
          ))}
        </div>

        {/* Right column — sticky with parallax */}
        <div className="relative">
          <div ref={stickyRef} className="sticky top-24">
            <motion.div style={{ y, scale, opacity }} className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/cashierReconcile.png"
                alt="RMS Screenshot"
                width={900}
                height={700}
                className="w-full h-auto"
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Section 3: Stacked images that gently float at different speeds creating depth
 */
function StackedCardsParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const yA = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yC = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const opacityA = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.9, 0.8]);
  const opacityB = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.95, 0.9]);
  const opacityC = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 1]);

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-6 py-24">
      <h3 className="text-2xl sm:text-3xl font-bold mb-10">Stacked Cards Parallax</h3>

      <div className="relative grid place-items-center">
        <motion.div style={{ y: yA, opacity: opacityA }} className="absolute -rotate-3 -top-8 left-4 md:left-24 w-[260px] sm:w-[340px] rounded-2xl overflow-hidden shadow-xl">
          <Image src="/assets/cashierOpen.png" alt="shot A" width={800} height={600} className="w-full h-auto" />
        </motion.div>
        <motion.div style={{ y: yB, opacity: opacityB }} className="relative rotate-1 w-[300px] sm:w-[420px] rounded-2xl overflow-hidden shadow-2xl">
          <Image src="/assets/favoriteProduct.png" alt="shot B" width={1000} height={800} className="w-full h-auto" />
        </motion.div>
        <motion.div style={{ y: yC, opacity: opacityC }} className="absolute rotate-2 top-10 right-2 md:right-24 w-[240px] sm:w-[320px] rounded-2xl overflow-hidden shadow-xl">
          <Image src="/assets/customerContract.png" alt="shot C" width={800} height={600} className="w-full h-auto" />
        </motion.div>
      </div>

      <p className="mt-14 text-zinc-400 max-w-3xl mx-auto text-center">
        Tip: Change the useTransform ranges to tune speed. Farther movement creates deeper parallax.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 py-20">
      <div className="mx-auto max-w-6xl rounded-2xl border border-zinc-800 bg-zinc-900/40 p-10">
        <h4 className="text-xl font-semibold">How to use</h4>
        <ul className="list-disc pl-5 text-zinc-300 mt-4 space-y-2">
          <li>Install: <code className="bg-zinc-800 px-2 py-0.5 rounded">npm i framer-motion</code></li>
          <li>Ensure Tailwind is set up in your Next.js project.</li>
          <li>Replace sample <code>/assets/*.png</code> with your images.</li>
          <li>Each section shows a different parallax pattern you can copy/paste.</li>
        </ul>
      </div>
    </footer>
  );
}
