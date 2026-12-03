"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Slide } from "./data";

const INTERVAL = 7000; // ms each project stays on screen

// One featured slot that takes turns between projects.
// Pauses on hover, keyboard focus, when off screen or the tab is hidden,
// and doesn't rotate on its own for people who ask for reduced motion.
export default function FeatRotator({ items }: { items: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(mq.matches);
    set();
    mq.addEventListener("change", set);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { mq.removeEventListener("change", set); io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const running = visible && !hidden && !paused && !still && items.length > 1;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % items.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, i, items.length]);

  const cur = items[i];
  return (
    <div
      ref={root}
      className={"rd-rot" + (running ? " is-running" : "")}
      style={{ ["--brand" as string]: cur.bg, ["--rot-ms" as string]: `${INTERVAL}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}
    >
      <div className="rd-rot-stack">
        {items.map((s, n) => {
          const main = s.actions.find((a) => a.primary) ?? s.actions[0];
          const on = n === i;
          return (
            <a
              key={s.slug}
              className={"rd-feat-card rd-rot-card" + (on ? " is-on" : "")}
              href={main.href}
              {...(main.external ? { target: "_blank", rel: "noreferrer" } : {})}
              style={{ ["--brand" as string]: s.bg }}
              aria-hidden={!on}
              tabIndex={on ? 0 : -1}
            >
              <span className="rd-feat-img">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 860px) 100vw, 540px" />
              </span>
              <span className="rd-feat-body">
                <span className="rd-feat-chips">
                  <span className="rd-feat-status">{s.chips[0]}</span>
                  <span className="rd-feat-kind">{s.chips[1]}</span>
                </span>
                <h3>{s.name}</h3>
                <span className="rd-feat-tag">{s.tagline}</span>
                <span className="rd-feat-sum">{s.brief ?? s.summary}</span>
                <span className="rd-feat-foot">
                  <span>{s.chips[2] ?? ""}</span>
                  <b>{main.label} <span aria-hidden="true">{main.external ? "↗" : "→"}</span></b>
                </span>
              </span>
            </a>
          );
        })}
      </div>
      <div className="rd-rot-tabs" role="group" aria-label="Choose a project">
        {items.map((s, n) => (
          <button
            key={s.slug}
            type="button"
            className={n === i ? "is-on" : ""}
            aria-pressed={n === i}
            onClick={() => setI(n)}
            style={{ ["--brand" as string]: s.bg }}
          >
            <span className="rd-rot-bar" key={n === i ? `on-${i}` : "off"} />
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
