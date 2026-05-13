"use client";

import { useEffect, useRef, useState } from "react";

export function DevelopersSection() {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="developers" ref={ref} className="relative border-t border-[#1e1e1e] scroll-mt-[56px]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Header row */}
        <div
          className={`border-b border-[#1e1e1e] py-8 transition-all duration-500 ${vis ? "opacity-100" : "opacity-0"}`}
        >
          <span className="sys-tag mb-3 block">GET IN TOUCH</span>
          <h2 className="font-display text-6xl lg:text-8xl leading-[0.88] tracking-tight text-[#f2ede6]">
            YOUR NEXT PLATFORM<br />
            <span style={{ WebkitTextStroke: "1px #3a3a3a", color: "transparent" }}>STARTS NOW</span>
          </h2>
        </div>

        {/* Content */}
        <div className="border-b border-[#1e1e1e] py-12 lg:py-16 text-center">
          <p className="font-mono text-sm text-[#5a5a5a] mb-10 max-w-2xl mx-auto leading-relaxed">
            From idea to launch — we handle cloud architecture, DevOps delivery, AI automation and full product engineering.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="mailto:Devconsultancy@gmail.com"
              className="group inline-flex items-center gap-4 bg-[#2196f3] text-[#050505] font-mono text-sm tracking-widest px-8 py-5 hover:bg-[#42a5f5] transition-colors font-semibold"
            >
              ✉ EMAIL US
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="tel:+918595805150"
              className="group inline-flex items-center gap-4 border border-[#2e2e2e] text-[#5a5a5a] font-mono text-sm tracking-widest px-8 py-5 hover:border-[#2196f3]/40 hover:text-[#2196f3] transition-colors"
            >
              📞 CALL US
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Badges */}
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {[
              { l: "INDIA BASED" },
              { l: "REMOTE DELIVERY WORLDWIDE" },
            ].map(s => (
              <div key={s.l} className="text-center">
                <div className="font-mono text-[10px] text-[#3a3a3a] tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
