import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ThemeToggler } from "./ThemeToggler";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const SECTIONS = ["inicio", "about", "skills", "projects", "experience", "contact"] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function DockItem({
  children,
  label,
  onClick,
  isActive,
  containerRef,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  isActive?: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const itemRef = useRef<HTMLButtonElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    const item = itemRef.current;
    if (!container || !item) return;

    const handleMouseMove = (e: MouseEvent) => {
      const containerRect = container.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const itemCenter = itemRect.left + itemRect.width / 2 - containerRect.left;
      const distance = Math.abs(e.clientX - containerRect.left - itemCenter);
      const maxDist = 100;
      const newScale = Math.max(1, 1.15 - (distance / maxDist) * 0.15);
      setScale(newScale);
    };

    const handleMouseLeave = () => setScale(1);

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [containerRef]);

  return (
    <motion.button
      ref={itemRef}
      type="button"
      onClick={onClick}
      style={{ scale }}
      className="relative flex h-10 items-center justify-center"
      aria-label={label}
    >
      <div
        className={`flex h-full w-full items-center justify-center rounded-full transition-colors duration-200 ${
          isActive
            ? "bg-terracotta/15 text-terracotta"
            : "text-clay hover:text-ink"
        }`}
      >
        {children}
      </div>
      {isActive && (
        <motion.span
          layoutId="dock-indicator"
          className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-terracotta"
          transition={{ duration: 0.3, ease }}
        />
      )}
    </motion.button>
  );
}

function DockSeparator() {
  return <div className="mx-1 h-5 w-px bg-line-strong" />;
}

export function Dock() {
  const { lang, t, toggle } = useLanguage();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: id === "contact" ? "end" : "start" });
        }
      });
    });
  };

  return (
    <>
      {/* Desktop Dock */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 hidden md:block ${
          scrolled ? "pt-2" : "pt-3"
        }`}
      >
        <nav
          ref={dockRef}
          className="mx-auto flex w-fit items-center gap-2.5 rounded-2xl border border-line-strong bg-cream/70 px-5 py-2 shadow-lg backdrop-blur-xl"
          aria-label="Principal"
        >
          {SECTIONS.map((id) => (
            <DockItem
              key={id}
              label={t.nav[id]}
              onClick={() => go(id)}
              isActive={active === id}
              containerRef={dockRef}
            >
              <span className="text-xs font-medium">{t.nav[id]}</span>
            </DockItem>
          ))}

          <DockSeparator />

          <DockItem
            label="GitHub"
            onClick={() => window.open("https://github.com/ju4n0ff", "_blank", "noopener,noreferrer")}
            containerRef={dockRef}
          >
            <GitHubIcon className="h-4 w-4" />
          </DockItem>
          <DockItem
            label="LinkedIn"
            onClick={() => window.open("https://linkedin.com/in/juanc-vega", "_blank", "noopener,noreferrer")}
            containerRef={dockRef}
          >
            <LinkedInIcon className="h-4 w-4" />
          </DockItem>
          <DockItem
            label="Email"
            onClick={() => window.open("mailto:juanvg.dev@gmail.com")}
            containerRef={dockRef}
          >
            <MailIcon className="h-4 w-4" />
          </DockItem>

          <DockSeparator />

          <DockItem
            label={t.langLabel}
            onClick={toggle}
            containerRef={dockRef}
          >
            <span className="text-[10px] font-bold">{t.langLabel}</span>
          </DockItem>

          <ThemeToggler className="h-9 w-9 rounded-full" />
        </nav>
      </motion.header>

      {/* Mobile Hamburger */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 md:hidden ${
          scrolled
            ? "border-b border-line bg-cream/85 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5" aria-label="Principal">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              className="rounded-full border border-line-strong px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 hover:border-terracotta hover:text-terracotta"
              aria-label="Cambiar idioma"
            >
              {t.langLabel}
            </button>
            <ThemeToggler />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-px w-5 bg-current" />
              <span className="h-px w-5 bg-current" />
            </span>
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.45, ease }}
            className="fixed inset-0 z-[60] flex flex-col bg-cream px-6 py-5 md:hidden"
          >
            <div className="flex h-20 items-center justify-end">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink"
                aria-label="Cerrar menú"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="Menú móvil">
              {SECTIONS.map((id, i) => (
                <motion.button
                  key={id}
                  type="button"
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.4 }}
                  onClick={() => go(id)}
                  className="flex items-baseline gap-4 border-b border-line py-4 text-left"
                >
                  <span className="font-display text-sm text-terracotta">0{i + 1}</span>
                  <span
                    className={`font-display text-3xl font-semibold transition-colors ${
                      active === id ? "text-ink" : "text-clay"
                    }`}
                  >
                    {t.nav[id]}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center justify-center gap-4 pb-4">
              <a
                href="https://github.com/ju4n0ff"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
              >
                <GitHubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://linkedin.com/in/juanc-vega"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
              >
                <LinkedInIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:juanvg.dev@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
              >
                <MailIcon className="h-4.5 w-4.5" />
              </a>
            </div>
            <p className="pb-2 text-center text-xs tracking-wide text-fog">
              {lang === "es" ? "Building immersive digital experiences." : "Construyendo experiencias digitales inmersivas."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
