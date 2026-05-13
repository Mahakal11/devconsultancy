"use client";

import { useEffect, useRef, useState } from "react";

/** @see https://developer.mozilla.org/docs/Web/CSS/easing-functions#ease-in-out */
function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

const COL = {
  outer: "rgba(0,168,255,0.25)",
  mid: "rgba(0,168,255,0.5)",
  cross: "rgba(0,168,255,0.08)",
  core: "#00A8FF",
  comet: "#D4F5FF",
} as const;

const W = 148;
const H = 58;
const cx = W / 2;
const cy = 20;
const R_OUTER = 18.5;
const R_MID = 13;
const MID_ARC_START = -Math.PI / 2;
const MID_ARC_END = MID_ARC_START + (3 * Math.PI) / 2;
const T_OUTER_S = 4;
const T_MID_S = 2.5;
const T_GLITCH_S = 3;
const GLITCH_JUMP_RAD = (15 * Math.PI) / 180;
const T_PULSE_S = 1.8;
const T_TAG_S = 3.05;

function useHudCanvasLoop(active: boolean) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let startNs: number | undefined;

    const resize = () => {
      const raw =
        typeof window.devicePixelRatio === "number"
          ? window.devicePixelRatio
          : 1;
      const dpr = Math.max(1, Math.min(raw, 2));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const frame = (ts: number) => {
      if (startNs === undefined) startNs = ts;
      const elapsedS = (ts - startNs) / 1000;

      ctx.clearRect(0, 0, W, H);

      ctx.strokeStyle = COL.cross;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 19.5, cy + 0.5);
      ctx.lineTo(cx + 19.5, cy + 0.5);
      ctx.moveTo(cx + 0.5, cy - 19.5);
      ctx.lineTo(cx + 0.5, cy + 19.5);
      ctx.stroke();

      const thetaOuter = ((((elapsedS / T_OUTER_S) % 1) + 1) % 1) * (2 * Math.PI);

      const glitchSteps = Math.floor(elapsedS / T_GLITCH_S);
      const thetaMidLinear = (-elapsedS / T_MID_S) * (2 * Math.PI);
      const thetaMid = thetaMidLinear + glitchSteps * GLITCH_JUMP_RAD;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(thetaOuter);
      ctx.beginPath();
      ctx.arc(0, 0, R_OUTER, 0, 2 * Math.PI);
      ctx.strokeStyle = COL.outer;
      ctx.lineWidth = 1;
      ctx.stroke();

      const cometR = 1.5;
      const cxComet = R_OUTER;
      const cyComet = 0;
      const cometGlow = ctx.createRadialGradient(
        cxComet,
        cyComet,
        0,
        cxComet,
        cyComet,
        cometR * 2
      );
      cometGlow.addColorStop(0, "#FFFFFF");
      cometGlow.addColorStop(0.45, COL.comet);
      cometGlow.addColorStop(1, "rgba(212,245,255,0)");
      ctx.fillStyle = cometGlow;
      ctx.beginPath();
      ctx.arc(cxComet, cyComet, cometR + 1, 0, 2 * Math.PI);
      ctx.fill();

      ctx.fillStyle = COL.comet;
      ctx.beginPath();
      ctx.arc(cxComet, cyComet, cometR, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(thetaMid);
      ctx.beginPath();
      ctx.arc(0, 0, R_MID, MID_ARC_START, MID_ARC_END, false);
      ctx.strokeStyle = COL.mid;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();

      const ph = (((elapsedS / T_PULSE_S) % 1) + 1) % 1;
      const pulse =
        ph < 0.5 ? easeInOut(ph * 2) : 1 - easeInOut((ph - 0.5) * 2);
      const scalePulse = 1 + 0.4 * pulse;
      const opacityPulse = 1 - 0.5 * pulse;

      ctx.save();
      ctx.globalAlpha = opacityPulse;
      ctx.translate(cx, cy);
      ctx.scale(scalePulse, scalePulse);
      ctx.shadowColor = COL.core;
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.fillStyle = COL.core;
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, 2 * Math.PI);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.restore();

      const labelY = cy + 26.5;
      const tagPh = (((elapsedS / T_TAG_S) % 1) + 1) % 1;
      const tagTri = tagPh < 0.5 ? tagPh * 2 : 2 - tagPh * 2;
      const tagBreathe = easeInOut(tagTri);
      const tagPop = 1 + 0.05 * Math.pow(tagBreathe, 0.38);
      const tagAlpha = 0.11 + 0.72 * tagBreathe;
      const tagScale = (0.935 + 0.1 * tagBreathe) * tagPop;

      ctx.save();
      ctx.strokeStyle = "rgba(0,168,255,0.065)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      const divY = Math.round(labelY - 7.5) + 0.5;
      ctx.moveTo(cx - 62 + 0.5, divY);
      ctx.lineTo(cx + 62 + 0.5, divY);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.font =
        '600 8.5px ui-monospace, "Cascadia Mono", "SFMono-Regular", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.letterSpacing = "1.6px";
      ctx.translate(cx, labelY);
      ctx.scale(tagScale, tagScale);
      ctx.globalAlpha = Math.min(1, tagAlpha);
      ctx.fillStyle = "#00A8FF";
      ctx.shadowColor = "rgba(0,168,255,0.4)";
      ctx.shadowBlur = 5;
      ctx.fillText("DEV CONSULTANCY", 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return canvasRef;
}

function waitWindowLoad(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

/** Full-viewport HUD preloader; fades out once fonts & window settle (with guards). */
export function SitePreloader() {
  const [phase, setPhase] = useState<"shown" | "exit" | "gone">("shown");
  const doneRef = useRef(false);

  const canvasLoopActive = phase === "shown";
  const canvasRef = useHudCanvasLoop(canvasLoopActive);

  useEffect(() => {
    doneRef.current = false;
    const minMs = 900;
    const maxFallbackMs = 4500;
    const exitHoldMs = 520;

    let fallbackId = 0;
    let hideAfterExitId = 0;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      window.clearTimeout(fallbackId);
      setPhase("exit");
      hideAfterExitId = window.setTimeout(() => setPhase("gone"), exitHoldMs);
    };

    fallbackId = window.setTimeout(finish, maxFallbackMs);

    let cancelled = false;
    void (async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* ignore */
      }
      await waitWindowLoad();
      await new Promise<void>((r) => window.setTimeout(r, minMs));
      if (!cancelled) finish();
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackId);
      window.clearTimeout(hideAfterExitId);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] transition-[opacity] duration-[480ms] ease-out motion-reduce:transition-none ${
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-busy={phase === "shown"}
      aria-label="Loading site"
      role="status"
    >
      <canvas ref={canvasRef} width={W} height={H} className="block" aria-hidden />
    </div>
  );
}
