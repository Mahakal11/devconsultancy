"use client";

import { useEffect, useState } from "react";
import { AgentParticleCanvas } from "./agent-particle-canvas";

const VERBS = ["BUILD", "AUTOMATE", "LAUNCH", "SCALE"];



export function HeroSection() {
  const [verbIdx, setVerbIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setVisible(true); }, []);

  useEffect(() => {
    const id = setInterval(() => setVerbIdx(v => (v + 1) % VERBS.length), 640);
    return () => clearInterval(id);
  }, []);



  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg pt-[56px]">
      {/* Particle canvas — right half of hero, full height, behind content */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[55%] pointer-events-none z-0">
        <AgentParticleCanvas className="w-full h-full" />
      </div>
      {/* Blue radial glow — reinforces canvas area */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse 50% 60% at 80% 50%, rgba(33,150,243,0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28 w-full">



        {/* ── MAIN LAYOUT ─── */}
        <div className="grid lg:grid-cols-[1fr] gap-12 lg:gap-20 items-start">

          {/* LEFT COLUMN */}
          <div>
            {/* Giant headline */}
            <div
              className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {/* Line 1 */}
              <div className="overflow-hidden">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#2196f3] mb-4">
                  — DEV CONSULTANCY · ENTERPRISE TECHNOLOGY
                </p>
              </div>

              {/* Big headline */}
              <h1 className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.88] tracking-tight text-[#f2ede6] uppercase">
                {''}
              </h1>

              {/* Animated verb */}
              <div key={verbIdx}>
                <h1 className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.88] tracking-tight text-[#f2ede6] uppercase">
                  {VERBS[verbIdx]}.
                </h1>
              </div>
            </div>

            {/* Subtext */}
            <div
              className={`mt-14 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <p className="text-base text-[#5a5a5a] leading-relaxed max-w-2xl">
                DEV CONSULTANCY helps businesses create modern websites, cloud-native products, DevOps pipelines, AI automation systems and enterprise-grade digital platforms from scratch.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8 w-fit">
                <a
                  href="#developers"
                  className="group inline-flex items-center gap-8 bg-[#2196f3] text-[#050505] font-mono text-sm tracking-widest px-6 py-4 hover:bg-[#42a5f5] transition-colors font-semibold whitespace-nowrap"
                >
                  CONNECT WITH US
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a
                  href="#security"
                  className="group inline-flex items-center gap-8 border border-[#1e1e1e] text-[#f2ede6] font-mono text-sm tracking-widest px-6 py-4 hover:border-[#2196f3]/40 hover:text-[#2196f3] transition-colors whitespace-nowrap"
                >
                  VIEW PORTFOLIO
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 mt-10 flex-wrap">
                <div>
                  <div className="font-display text-2xl text-[#2196f3]">6+</div>
                  <div className="font-mono text-[9px] text-[#3a3a3a] tracking-widest">cloud platforms</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-[#2196f3]">10+</div>
                  <div className="font-mono text-[9px] text-[#3a3a3a] tracking-widest">pipeline tools</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-[#2196f3]">3+</div>
                  <div className="font-mono text-[9px] text-[#3a3a3a] tracking-widest">clients delivered</div>
                </div>
              </div>
            </div>
          </div>


        </div>

      </div>

      {/* ── BOTTOM TICKER — full viewport width ─── */}
      <div
        className={`absolute bottom-0 left-0 right-0 border-t border-[#1e1e1e] py-5 transition-all duration-700 delay-700 ${visible ? "opacity-100" : "opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="marquee-fast whitespace-nowrap flex gap-16">
            {[...Array(2)].map((_, rep) => (
              <span key={rep} className="inline-flex items-center gap-16">
                {[
                  "CLOUD INFRASTRUCTURE",
                  "CI/CD AUTOMATION",
                  "AI WORKFLOWS",
                  "WEBSITE DEVELOPMENT",
                  "PRODUCT LAUNCH",
                  "MONITORING SETUP",
                  "DEVOPS PIPELINES",
                  "ENTERPRISE ENGINEERING",
                ].map(item => (
                  <span key={item} className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-[#3a3a3a]">
                    <span className="w-1 h-1 bg-[#2196f3] inline-block shrink-0" />
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
