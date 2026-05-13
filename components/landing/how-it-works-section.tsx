"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    id: "01",
    tag: "PLAN",
    title: "DEFINE YOUR\nREQUIREMENTS",
    desc: "We understand your business goals, technical needs and delivery timeline. Architecture and stack selection happen here.",
    code: `# REQUIREMENTS GATHERING & ARCHITECTURE

business_goals:
  - objective
  - timeline
  - budget

technical_needs:
  - infrastructure
  - scalability
  - integrations

deliverables:
  - architecture_document
  - tech_stack_proposal
  - project_timeline`,
  },
  {
    id: "02",
    tag: "BUILD",
    title: "ENGINEER THE\nSOLUTION",
    desc: "Full-stack development, cloud setup, DevOps pipelines and AI integration. Built for production from day one.",
    code: `# DEVELOPMENT & DEPLOYMENT SETUP

development:
  - full_stack_engineering
  - cloud_infrastructure
  - devops_pipelines

quality:
  - code_review
  - testing
  - security_audit

integration:
  - ci_cd_automation
  - monitoring_setup
  - performance_tuning`,
  },
  {
    id: "03",
    tag: "LAUNCH",
    title: "DEPLOY &\nSCALE",
    desc: "Go live with CI/CD automation, monitoring, observability and ongoing support. Built to scale.",
    code: `# PRODUCTION DEPLOYMENT & SCALING

deployment:
  - live_launch
  - traffic_routing
  - rollback_plan

monitoring:
  - real_time_alerts
  - performance_metrics
  - user_analytics

scaling:
  - auto_scaling_config
  - load_balancing
  - capacity_planning`,
  },
];

export function HowItWorksSection() {
  const [active, setActive]   = useState(0);
  const [vis, setVis]         = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % STEPS.length), 5000);
    return () => clearInterval(id);
  }, []);

  const step = STEPS[active];

  return (
    <section id="how-it-works" ref={ref} className="relative border-t border-[#1e1e1e] bg-[#080808] scroll-mt-[56px]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Header row */}
        <div
          className={`border-b border-[#1e1e1e] py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 transition-all duration-500 ${vis ? "opacity-100" : "opacity-0"}`}
        >
          <div>
            <span className="sys-tag mb-3 block">HOW WE WORK</span>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.88] tracking-tight text-[#f2ede6]">
              DELIVER IN<br />
              <span style={{ WebkitTextStroke: "1px #3a3a3a", color: "transparent" }}>THREE PHASES</span>
            </h2>
          </div>
          <span className="font-mono text-[10px] text-[#3a3a3a] tracking-widest">
            PLAN &nbsp;·&nbsp; BUILD &nbsp;·&nbsp; LAUNCH
          </span>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-[280px_1fr] border-b border-[#1e1e1e]">
          {/* Step nav */}
          <div className="border-r border-[#1e1e1e]">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`w-full text-left border-b border-[#1e1e1e] p-6 transition-all duration-200 group ${
                  active === i ? "bg-[#0e0e0e]" : "hover:bg-[#0a0a0a]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px] text-[#3a3a3a] tracking-widest">{s.tag}</span>
                  <span className="font-mono text-[10px] text-[#3a3a3a]">{s.id}</span>
                </div>
                <h3 className={`font-display text-2xl leading-[0.9] transition-colors ${
                  active === i ? "text-[#2196f3]" : "text-[#3a3a3a] group-hover:text-[#5a5a5a]"
                }`}>
                  {s.title}
                </h3>
                {/* Progress bar */}
                {active === i && (
                  <div className="mt-4 h-px bg-[#1e1e1e] overflow-hidden">
                    <div
                      key={active}
                      className="h-full bg-[#2196f3]"
                      style={{ width: 0, animation: "draw-line 5s linear forwards" }}
                    />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Content panel */}
          <div className="grid lg:grid-cols-2">
            {/* Description */}
            <div className="border-r border-[#1e1e1e] p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm text-[#5a5a5a] leading-relaxed mb-8">{step.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 font-mono text-[11px] text-[#2196f3] tracking-wider hover:underline">
                  READ DOCS →
                </a>
              </div>
              <div className="mt-8 font-mono text-[10px] text-[#3a3a3a] border-t border-[#1e1e1e] pt-4">
                PHASE &nbsp;{step.id} &nbsp;OF &nbsp;03
              </div>
            </div>

            {/* Code block */}
            <div className="bg-[#050505]">
              {/* Code header */}
              <div className="border-b border-[#1e1e1e] px-5 py-3 flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#3a3a3a]">delivery-stack.yml</span>
                <div className="flex items-center gap-2">
                  <span className="status-pulse w-1.5 h-1.5 rounded-full bg-[#22c55e] inline-block" />
                  <span className="font-mono text-[10px] text-[#22c55e]">READY</span>
                </div>
              </div>
              {/* Code lines */}
              <div className="p-6 font-mono text-[12px] min-h-[260px]">
                <pre>
                  {step.code.split("\n").map((line, li) => (
                    <div
                      key={`${active}-${li}`}
                      className="leading-7"
                      style={{ animation: `fade-up 0.3s ease ${li * 60}ms both` }}
                    >
                      <span className="text-[#3a3a3a] select-none w-5 inline-block text-right mr-4">
                        {li + 1}
                      </span>
                      <span className="text-[#5a5a5a]">{line}</span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
