"use client";

import { useEffect, useRef, useState } from "react";

const ROW1 = [
  { name: "Azure",       cat: "CLOUD" },
  { name: "AWS",         cat: "CLOUD" },
  { name: "GCP",         cat: "CLOUD" },
  { name: "Kubernetes",  cat: "ORCHESTRATION" },
  { name: "Docker",      cat: "CONTAINERS" },
  { name: "Jenkins",     cat: "CI/CD" },
  { name: "GitHub Actions", cat: "CI/CD" },
  { name: "Azure DevOps", cat: "CI/CD" },
  { name: "Terraform",   cat: "IaC" },
  { name: "Power Automate", cat: "AUTOMATION" },
];

const ROW2 = [
  { name: "Copilot Studio", cat: "AI" },
  { name: "Python",      cat: "BACKEND" },
  { name: "React",       cat: "FRONTEND" },
  { name: "Node.js",     cat: "BACKEND" },
  { name: "Grafana",     cat: "MONITORING" },
  { name: "Prometheus",  cat: "MONITORING" },
  { name: "Splunk",      cat: "OBSERVABILITY" },
  { name: "SonarQube",   cat: "QUALITY" },
  { name: "Veracode",    cat: "SECURITY" },
  { name: "Prisma",      cat: "SECURITY" },
];

function IntChip({ name, cat }: { name: string; cat: string }) {
  return (
    <div className="shrink-0 flex items-center gap-4 border border-[#1e1e1e] px-5 py-3.5 hover:border-[#2196f3]/40 hover:bg-[#2196f3]/5 transition-all duration-200 cursor-default group">
      <span className="font-mono text-[9px] text-[#3a3a3a] tracking-widest">{cat}</span>
      <span className="font-display text-lg text-[#5a5a5a] group-hover:text-[#f2ede6] transition-colors">
        {name}
      </span>
    </div>
  );
}

export function IntegrationsSection() {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="integrations" className="relative border-t border-[#1e1e1e] scroll-mt-[56px]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`border-b border-[#1e1e1e] py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 transition-all duration-500 ${vis ? "opacity-100" : "opacity-0"}`}
        >
          <div>
            <span className="sys-tag mb-3 block">TECHNOLOGY STACK</span>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.88] tracking-tight text-[#f2ede6]">
              TOOLS WE<br />
              <span style={{ WebkitTextStroke: "1px #3a3a3a", color: "transparent" }}>BUILD WITH</span>
            </h2>
          </div>
          <p className="font-mono text-[10px] text-[#3a3a3a] max-w-[220px] text-right hidden lg:block leading-relaxed">
            CLOUD · DEVOPS · AI &nbsp;/&nbsp; ENTERPRISE TECHNOLOGIES
          </p>
        </div>
      </div>

      {/* Marquee rows — full width */}
      <div className="border-b border-[#1e1e1e] py-4 overflow-hidden">
        <div className="flex gap-3 marquee">
          {[...Array(2)].map((_, ri) => (
            <div key={ri} className="flex gap-3 shrink-0">
              {ROW1.map(i => <IntChip key={`${i.name}-${ri}`} {...i} />)}
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-[#1e1e1e] py-4 overflow-hidden">
        <div className="flex gap-3" style={{ animation: "marquee 20s linear infinite reverse" }}>
          {[...Array(2)].map((_, ri) => (
            <div key={ri} className="flex gap-3 shrink-0">
              {ROW2.map(i => <IntChip key={`${i.name}-${ri}`} {...i} />)}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#3a3a3a]">+ 50 MORE TECHNOLOGIES INTEGRATED</span>
        <a href="#" className="font-mono text-[10px] text-[#2196f3] hover:underline tracking-wider">
          FULL STACK →
        </a>
      </div>
    </section>
  );
}
