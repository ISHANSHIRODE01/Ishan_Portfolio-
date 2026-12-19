"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Download, Menu, Moon, Sun, X } from "lucide-react";

const sections = ["Overview", "Projects", "Experience", "Skills", "Contact"];

export default function SiteHeader({ detail = false }: { detail?: boolean }) {
  const {resolvedTheme,setTheme}=useTheme();
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState(detail ? "Projects" : "Overview");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (detail) return;
    const anchors = sections.map(name => document.getElementById(name.toLowerCase()));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let index = 0;
      anchors.forEach((anchor, i) => {
        if (anchor && anchor.getBoundingClientRect().top <= 120) index = i;
      });
      setCurrent(bottom ? "Contact" : sections[index]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [detail]);

  return (
    <header className="site-head" onKeyDown={event => {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
    }}>
      <div className="wrap header-in">
        <Link href="/#overview" aria-label="IS. Ishan Shirode home" className="wordmark" onClick={() => setMenu(false)}>
          IS<span>.</span>
        </Link>
        <div className="head-tools">
          <button className="theme" aria-label="Toggle light and dark mode" title="Toggle theme"
            onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}>
            <Sun className="sun"/><Moon className="moon"/>
          </button>
          <a className="resume" href="/Ishan_Shirode_Resume.pdf" download onClick={() => setMenu(false)}>
            Resume <Download size={16} />
          </a>
        </div>
        <button ref={toggle} className="nav-switch" aria-controls="sections" aria-expanded={menu}
          aria-label={menu ? "Close navigation" : "Open navigation"} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="sections" className={menu ? "expanded" : ""} aria-label="Main">
          {sections.map(name => (
            <Link key={name} href={"/#" + name.toLowerCase()} onClick={() => setMenu(false)}
              aria-current={current === name ? "location" : undefined}>{name}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
