"use client";

import { useEffect, useRef, useState } from "react";

const CERTS = ["MYSHIPR", "PRIHUL", "ANAND_FASTENERS"];

const FEATURES = [
  {
    id: "01",
    tag: "LOGISTICS",
    title: "MYSHIPR",
    desc: "Cloud Product & Logistics Platform · Cloud infrastructure setup · CI/CD pipeline implementation · Product deployment architecture · DevOps automation · Monitoring and release optimization",
  },
  {
    id: "02",
    tag: "ECOMMERCE",
    title: "PRIHUL",
    desc: "Website Development & Product Engineering · Website development from scratch · Responsive frontend architecture · Backend integration · Cloud hosting setup · Performance optimization",
  },
  {
    id: "03",
    tag: "MANUFACTURING",
    title: "ANAND FASTENERS",
    desc: "Enterprise Website & Cloud Launch · Corporate website development · Product launch infrastructure · Cloud deployment · Hosting configuration · Secure deployment workflows",
  },
];

export function SecuritySection() {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="security" ref={ref} className="relative border-t border-[#1e1e1e] bg-[#080808] scroll-mt-[56px]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Header row */}
        <div
          className={`border-b border-[#1e1e1e] py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 transition-all duration-500 ${vis ? "opacity-100" : "opacity-0"}`}
        >
          <div>
            <span className="sys-tag mb-3 block">PORTFOLIO</span>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.88] tracking-tight text-[#f2ede6]">
              CLIENT WORK &<br />
              <span style={{ WebkitTextStroke: "1px #3a3a3a", color: "transparent" }}>DELIVERY EXPERIENCE</span>
            </h2>
          </div>
          {/* Client badges */}
          <div className="flex flex-wrap gap-2">
            {CERTS.map((c, i) => (
              <span
                key={c}
                className={`font-mono text-[9px] tracking-widest border border-[#2e2e2e] px-3 py-2 text-[#5a5a5a] hover:border-[#2196f3]/40 hover:text-[#2196f3] transition-all duration-200 cursor-default ${
                  vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
                style={{ transitionDelay: `${i * 50 + 200}ms` }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 border-b border-[#1e1e1e]">
          {FEATURES.map((f, i) => (
            <div
              key={f.id}
              className={`border-r border-[#1e1e1e] last:border-r-0 p-6 row-hover transition-all duration-500 group ${
                vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Project dot indicator */}
              <div className="h-3 mb-5 relative overflow-hidden">
                <span className="w-2 h-2 rounded-full bg-[#2196f3] inline-block" />
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="sys-tag text-[9px]">{f.tag}</span>
                <span className="font-mono text-[9px] text-[#2e2e2e]">{f.id}</span>
              </div>
              <h3 className="font-display text-2xl leading-[0.9] text-[#f2ede6] mb-3 group-hover:text-[#2196f3] transition-colors">
                {f.title}
              </h3>
              <p className="text-sm text-[#5a5a5a] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="py-5 flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#3a3a3a]">
            ENTERPRISE PROJECTS · MISSION CRITICAL SYSTEMS
          </span>
          <a href="#" className="font-mono text-[10px] text-[#2196f3] hover:underline tracking-wider">
            VIEW CASE STUDIES →
          </a>
        </div>
      </div>
    </section>
  );
}
