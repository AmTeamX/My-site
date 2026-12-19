"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

const links = [
  { href: "/", key: "H", label: "Home" },
  { href: "/#about", key: "A", label: "About" },
  { href: "/portfolio", key: "W", label: "Work" },
  { href: "/resume", key: "R", label: "Resume" },
  { href: "/contact", key: "C", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const applyThemeToggle = useCallback(() => {
    const dark = !document.documentElement.classList.contains("dark");
    document.cookie = `theme=${dark ? "dark" : "light"}; Path=/; Max-Age=31536000; SameSite=Lax${
      location.protocol === "https:" ? "; Secure" : ""
    }`;
    document.documentElement.classList.toggle("dark", dark);
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", dark ? "dark" : "light");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#011627" : "#eaeaea");
  }, []);

  const toggleDark = (event) => {
    try {
      applyThemeToggle();
      event.preventDefault();
    } catch {
      // Allow native form fallback if storage is blocked.
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "t") {
        event.preventDefault();
        try {
          applyThemeToggle();
        } catch {
          // Ignore toggle error in restricted environments.
        }
        return;
      }

      const match = links.find((item) => item.key.toLowerCase() === key);
      if (match) {
        event.preventDefault();
        router.push(match.href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [applyThemeToggle, router]);

  return (
    <header className="sdev-nav">
      <nav className="sdev-nav-inner" aria-label="Main navigation">
        <div className="sdev-nav-left">
          <Link href="/" className="sdev-nav-mark" aria-label="PWTeam home">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path d="M2.5 1.5L11.5 1.5L10.5 11.5L1.5 11.5L2.5 1.5Z" fill="var(--color-cta)" />
            </svg>
            <span>PWTEAM</span>
          </Link>

          <div className="sdev-nav-links">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="sdev-nav-pill"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                <span className="sdev-nav-key" aria-hidden="true">
                  [ {item.key} ]
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="sdev-nav-controls">
          <form action="/theme" method="post" onSubmit={toggleDark}>
            <input type="hidden" name="returnTo" value={pathname} />
            <button type="submit" className="sdev-theme-btn">
              <span className="sdev-nav-key" aria-hidden="true">
                [ T ]
              </span>
              <span className="theme-dark sdev-theme-label">Light</span>
              <span className="theme-light sdev-theme-label">Night</span>
              <span className="theme-dark" aria-hidden="true">
                ☀
              </span>
              <span className="theme-light" aria-hidden="true">
                ◐
              </span>
              <span className="sr-only theme-dark">Switch to light theme</span>
              <span className="sr-only theme-light">Switch to night theme</span>
            </button>
          </form>
          <button
            type="button"
            className="sdev-menu-toggle"
            aria-label="Navigation menu"
            popoverTarget="mobile-navigation"
          >
            <span className="menu-icon-open" aria-hidden="true">
              ☰
            </span>
            <span className="menu-icon-close" aria-hidden="true">
              ×
            </span>
          </button>
        </div>

        <div id="mobile-navigation" className="mobile-nav-panel" popover="auto">
          {links.map((item) =>
            item.href === "/#about" ? (
              <a
                key={item.href}
                href="/about"
                onClick={(event) =>
                  event.currentTarget.closest("[popover]")?.hidePopover()
                }
              >
                <span>[ {item.key} ]</span>
                <span>{item.label}</span>
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={(event) =>
                  event.currentTarget.closest("[popover]")?.hidePopover()
                }
              >
                <span>[ {item.key} ]</span>
                <span>{item.label}</span>
              </Link>
            )
          )}
        </div>
      </nav>
    </header>
  );
}
