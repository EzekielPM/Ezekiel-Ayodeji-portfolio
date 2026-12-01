"use client";

import { useEffect, useRef, useState } from "react";
import RdBookCall from "./BookCall";

// Opens the booking form in a pop-up instead of sending people to /book.
// Any link to "/book" on the page opens it; /book itself still works as a
// full page for shared links, new tabs and visitors without JavaScript.
export default function BookModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (window.location.pathname.replace(/\/$/, "") === "/book") return;
    const dlg = ref.current;
    if (!dlg) return;

    const open = (from?: HTMLElement | null) => {
      opener.current = from ?? (document.activeElement as HTMLElement | null);
      setMounted(true);
      if (!dlg.open) dlg.showModal();
      document.documentElement.classList.add("rd-modal-open");
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href="/book"]') as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      e.preventDefault();
      open(a);
    };
    const onClose = () => {
      document.documentElement.classList.remove("rd-modal-open");
      if (window.location.hash === "#book") history.replaceState(null, "", window.location.pathname + window.location.search);
      opener.current?.focus?.();
    };
    // Click on the dimmed backdrop closes it.
    const onBackdrop = (e: MouseEvent) => { if (e.target === dlg) dlg.close(); };

    document.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    dlg.addEventListener("click", onBackdrop);
    if (window.location.hash === "#book") open(null);
    return () => {
      document.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
      dlg.removeEventListener("click", onBackdrop);
    };
  }, []);

  return (
    <dialog ref={ref} className="rd-book-modal" aria-labelledby="rd-book-modal-h">
      <div className="rd-book-modal-inner">
        <div className="rd-book-modal-head">
          <div>
            <p className="rd-kicker">Book a 30-minute call</p>
            <h2 id="rd-book-modal-h">Let&apos;s talk about what you&apos;re building.</h2>
            <p>Tell me a little, then pick a time. Google Meet or Zoom; I&apos;ll confirm by email within a day.</p>
          </div>
          <button type="button" className="rd-book-modal-x" aria-label="Close booking" onClick={() => ref.current?.close()}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        </div>
        {mounted && <RdBookCall />}
      </div>
    </dialog>
  );
}
