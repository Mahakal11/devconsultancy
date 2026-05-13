"use client";

import { useEffect, useRef, useState } from "react";

function AnimCounter({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const dur = 1800;
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setN(Math.floor(ease * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return (
    <div
      ref={ref}
      className="font-display text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight text-[#f2ede6] tabular-nums"
    >
      {prefix}
      {n.toLocaleString()}
      {suffix}
    </div>
  );
}

// Each day: 0 = healthy, 1 = degraded, 2 = incident
const UPTIME_DATA: number[] = (() => {
  const d: number[] = [];
  for (let i = 0; i < 90; i++) {
    if (i === 14 || i === 51) d.push(2);      // incident
    else if (i === 22 || i === 63 || i === 77) d.push(1); // degraded
    else d.push(0);
  }
  return d;
})();

const STATUS_COLOR: Record<number, string> = {
  0: "#22c55e",
  1: "#f59e0b",
  2: "#ef4444",
};

const METRICS = [
  {
    end: 0,
    suffix: "",
    label: "ENTERPRISE-GRADE ENGINEERING",
    sub: "Reliable, scalable and clean engineering designed for long-term business growth.",
    display: "✓",
  },
  {
    end: 0,
    suffix: "",
    label: "AUTOMATION-FIRST DELIVERY",
    sub: "Fast, repeatable and structured delivery through automation and CI/CD pipelines.",
    display: "✓",
  },
  {
    end: 0,
    suffix: "",
    label: "PRODUCTION READY SYSTEMS",
    sub: "Builds designed for security, observability, performance and real-world launch.",
    display: "✓",
  },
  {
    end: 0,
    suffix: "",
    label: "REMOTE DELIVERY WORLDWIDE",
    sub: "Based in India, delivering globally with async-first communication and fast turnaround.",
    display: "✓",
  },
];

export function MetricsSection() {
  const [vis, setVis] = useState(false);
  const [time, setTime] = useState("");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="metrics" ref={ref} className="relative border-t border-[#1e1e1e] scroll-mt-[56px]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div
          className={`border-b border-[#1e1e1e] py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 transition-all duration-500 ${
            vis ? "opacity-100" : "opacity-0"
          }`}
        >
          <div>
            <span className="sys-tag mb-3 block">WHY US</span>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.88] tracking-tight text-[#f2ede6]">
              SCALE YOU
              <br />
              <span
                style={{ WebkitTextStroke: "1px #3a3a3a", color: "transparent" }}
              >
                CAN TRUST
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-[#3a3a3a]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] inline-block animate-pulse" />
            <span className="text-[#22c55e]">ACTIVE</span>
            <span className="tabular-nums">{time}</span>
          </div>
        </div>

        {/* Metrics grid — each cell has a fixed min-height and overflow-hidden to prevent bleed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#1e1e1e]">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={`border-r border-[#1e1e1e] last:border-r-0 border-b lg:last:border-b-0 p-6 lg:p-8 overflow-hidden transition-all duration-500 ${
                vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="mt-3 font-mono text-[11px] text-[#2196f3] tracking-[0.18em] font-semibold">
                {m.label}
              </div>
              <div className="mt-2 text-sm text-[#5a5a5a] leading-relaxed">
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Growth section */}
        <div className="py-6 border-t border-[#1e1e1e]">
          <span className="font-mono text-[10px] text-[#3a3a3a]">
            TRUSTED BY STARTUPS TO ENTERPRISES · DELIVERING SINCE 2020
          </span>
        </div>

      </div>
    </section>
  );
}
