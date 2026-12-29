"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, profile } from "../content";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Every visit starts at the top, even if the address ends in #projects or the phone remembers an old position.
  useEffect(() => {
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <header className="header" data-open={open}>
      <a href="#top" className="brand" aria-label={`${profile.name}, home`} onClick={close}>
        <Image src="/logo.webp" alt="" width={60} height={60} loading="eager" />
      </a>
      <button
        type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav"
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}
      >
        <span /><span />  <span />
      </button>
      <nav id="main-nav" aria-label="Main">
        {nav.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
        <a href="#about" className="button" onClick={close}>About Me</a>
      </nav>
    </header>
  );
}
