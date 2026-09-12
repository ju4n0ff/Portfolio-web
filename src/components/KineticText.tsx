import { useRef, useEffect, useState } from "react";

interface KineticTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}

export function KineticText({ text, className = "", as: Tag = "h1" }: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <Tag ref={containerRef as React.Ref<HTMLHeadingElement>} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <KineticChar key={`${char}-${i}`} char={char} containerRef={containerRef} />
      ))}
    </Tag>
  );
}

function KineticChar({
  char,
  containerRef,
}: {
  char: string;
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const charRef = useRef<HTMLSpanElement>(null);
  const [fontWeight, setFontWeight] = useState(400);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const charEl = charRef.current;
      if (!charEl) return;
      const charRect = charEl.getBoundingClientRect();
      const charCenter = charRect.left + charRect.width / 2;
      const distance = Math.abs(e.clientX - charCenter);
      const maxDist = 100;
      const normalized = Math.min(1, distance / maxDist);
      const newWeight = Math.round(900 - normalized * 500);
      const newScale = 1 + (1 - normalized) * 0.15;
      setFontWeight(newWeight);
      setScale(newScale);
    };

    const handleMouseLeave = () => {
      setFontWeight(400);
      setScale(1);
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [containerRef]);

  return (
    <span
      ref={charRef}
      style={{
        fontWeight,
        transform: `scale(${scale})`,
        display: "inline-block",
        whiteSpace: char === " " ? "pre" : "normal",
        transition: "font-weight 0.15s ease, transform 0.15s ease",
        transformOrigin: "bottom",
      }}
    >
      {char}
    </span>
  );
}
