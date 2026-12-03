"use client";

import Image from "next/image";
import { useState } from "react";

export type Screen = { tab: string; src: string; caption: string };

// Tabbed screen viewer with previous / next arrows.
export default function Screens({ items }: { items: Screen[] }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + items.length) % items.length);
  const cur = items[i];
  return (
    <div className="qc-viewer">
      <div className="qc-vbar">
        <div className="qc-vtabs" role="tablist" aria-label="QueueLite screens">
          {items.map((s, n) => (
            <button key={s.tab} type="button" role="tab" aria-selected={n === i} aria-controls="qc-vpanel" onClick={() => setI(n)}>
              {s.tab}
            </button>
          ))}
        </div>
        <div className="qc-varrows">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous screen">←</button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next screen">→</button>
        </div>
      </div>
      <div className="qc-vstage" id="qc-vpanel" role="tabpanel">
        <figure key={cur.src}>
          <Image src={cur.src} alt={cur.caption} width={720} height={958} sizes="(max-width: 760px) 90vw, 360px" />
          <figcaption>
            <span>{cur.caption}</span>
            <small>Sample data · {i + 1} of {items.length}</small>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
