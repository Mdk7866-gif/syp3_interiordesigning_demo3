"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, studio } from "@/data/site";
import BrandMark from "@/components/BrandMark";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link
          className="brand-link"
          href="/"
          aria-label={`${studio.name} home`}
          onClick={() => setIsOpen(false)}
        >
          <BrandMark />
          <span className="brand-copy">
            <span className="brand-name">Form <span>&</span> Field</span>
            <span className="brand-descriptor">Interior architecture</span>
          </span>
        </Link>

        <button
          className={`menu-toggle${isOpen ? " is-open" : ""}`}
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="menu-lines" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="menu-label" aria-hidden="true">{isOpen ? "Close" : "Menu"}</span>
        </button>

        <nav
          aria-label="Primary navigation"
          className={`primary-nav${isOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`nav-link${isActive ? " is-active" : ""}`}
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
