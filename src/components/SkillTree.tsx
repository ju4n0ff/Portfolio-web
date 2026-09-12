import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";

// ============================================================
// DATA
// ============================================================
type CategoryKey = "frontend" | "backend" | "tools" | "mindset";

interface CategoryMeta {
  labelEs: string;
  labelEn: string;
  icon: string;
  color: string;
  glow: string;
  skills: { es: string; en: string; hint: string }[];
}

const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
  frontend: {
    labelEs: "Frontend",
    labelEn: "Frontend",
    icon: "\u2728",
    color: "#C2703D",
    glow: "rgba(194,112,61,0.35)",
    skills: [
      { es: "React", en: "React", hint: "Componentes y Hooks" },
      { es: "Angular", en: "Angular", hint: "Apps empresariales" },
      { es: "JavaScript", en: "JavaScript", hint: "Interactividad web" },
      { es: "TypeScript", en: "TypeScript", hint: "Tipado seguro" },
      { es: "TailwindCSS", en: "TailwindCSS", hint: "Utility-first CSS" },
      { es: "HTML", en: "HTML", hint: "Estructura sem\u00e1ntica" },
      { es: "CSS", en: "CSS", hint: "Estilos modernos" },
      { es: "Bootstrap", en: "Bootstrap", hint: "UI responsiva" },
    ],
  },
  backend: {
    labelEs: "Backend",
    labelEn: "Backend",
    icon: "\u2699\uFE0F",
    color: "#D9B36C",
    glow: "rgba(217,179,108,0.35)",
    skills: [
      { es: "Spring Boot", en: "Spring Boot", hint: "APIs robustas" },
      { es: "PostgreSQL", en: "PostgreSQL", hint: "Datos confiables" },
      { es: "MongoDB", en: "MongoDB", hint: "Documentos flexibles" },
      { es: "MySQL", en: "MySQL", hint: "Modelado relacional" },
      { es: "REST APIs", en: "REST APIs", hint: "Integraci\u00f3n entre sistemas" },
    ],
  },
  tools: {
    labelEs: "Herramientas",
    labelEn: "Tools",
    icon: "\uD83D\uDEE0\uFE0F",
    color: "#8A8178",
    glow: "rgba(138,129,120,0.35)",
    skills: [
      { es: "Git", en: "Git", hint: "Version control" },
      { es: "GitHub", en: "GitHub", hint: "Colaboraci\u00f3n" },
      { es: "Figma", en: "Figma", hint: "Dise\u00f1o UI" },
      { es: "Docker", en: "Docker", hint: "Entornos reproducibles" },
      { es: "Vercel", en: "Vercel", hint: "Deploys instant\u00e1neos" },
      { es: "Render", en: "Render", hint: "Hosting de APIs" },
      { es: "Railway", en: "Railway", hint: "Despliegue sin fricci\u00f3n" },
      { es: "VS Code", en: "VS Code", hint: "Editor principal" },
      { es: "Trello", en: "Trello", hint: "Gesti\u00f3n de tareas" },
    ],
  },
  mindset: {
    labelEs: "Mentalidad",
    labelEn: "Mindset",
    icon: "\uD83E\uDDE0",
    color: "#6B6259",
    glow: "rgba(107,98,89,0.35)",
    skills: [
      { es: "Problem Solving", en: "Problem Solving", hint: "Resolver con m\u00e9todo" },
      { es: "Systems Thinking", en: "Systems Thinking", hint: "Ver el todo, no la parte" },
      { es: "UI/UX Design", en: "UI/UX Design", hint: "Interfaces que se entienden" },
      { es: "Creatividad", en: "Creativity", hint: "Ideas en dise\u00f1o" },
      { es: "Trabajo en equipo", en: "Teamwork", hint: "Colaborar para sumar" },
      { es: "Aprendizaje continuo", en: "Continuous Learning", hint: "Nunca dejo de aprender" },
    ],
  },
};

const CATEGORY_ORDER: CategoryKey[] = ["frontend", "backend", "tools", "mindset"];

// ============================================================
// LAYOUT POSITIONS (percentage-based, relative to container)
// ============================================================
interface Pos {
  x: number;
  y: number;
}

function computeLayout() {
  const root: Pos = { x: 50, y: 92 };

  const catPositions: Record<CategoryKey, Pos> = {
    frontend: { x: 15, y: 58 },
    backend: { x: 38.3, y: 58 },
    tools: { x: 61.7, y: 58 },
    mindset: { x: 85, y: 58 },
  };

  const skillPositions: Record<string, Pos[]> = {};

  CATEGORY_ORDER.forEach((cat) => {
    const meta = CATEGORIES[cat];
    const count = meta.skills.length;
    const catPos = catPositions[cat];

    skillPositions[cat] = meta.skills.map((_, i) => {
      const spread = Math.min(count * 7, 42);
      const startY = catPos.y + 10;
      const rowHeight = spread / Math.max(count - 1, 1);
      const y = count === 1 ? catPos.y + 14 : startY + i * rowHeight;
      const xOffset = (i % 2 === 0 ? -1 : 1) * (3 + (i % 3) * 2.5);
      return {
        x: Math.max(4, Math.min(96, catPos.x + xOffset)),
        y: Math.min(y, 88),
      };
    });
  });

  return { root, catPositions, skillPositions };
}

// ============================================================
// SVG CONNECTION LINE
// ============================================================
function ConnectionLine({
  from,
  to,
  color,
  delay,
  inView,
}: {
  from: Pos;
  to: Pos;
  color: string;
  delay: number;
  inView: boolean;
}) {
  const midY = (from.y + to.y) / 2;
  const d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeDasharray="6 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={inView ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// ============================================================
// FLOATING PARTICLES
// ============================================================
function Particles({ inView }: { inView: boolean }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: 8 + Math.random() * 84,
        y: 10 + Math.random() * 80,
        size: 1.5 + Math.random() * 2.5,
        dur: 4 + Math.random() * 6,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: "radial-gradient(circle, rgba(217,179,108,0.5) 0%, transparent 70%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={
            inView
              ? {
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0.5],
                  y: [0, -30, -60],
                }
              : { opacity: 0, scale: 0 }
          }
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// ============================================================
// SKILL NODE
// ============================================================
function SkillNode({
  label,
  hint,
  color,
  glow,
  x,
  y,
  delay,
  inView,
}: {
  label: string;
  hint: string;
  color: string;
  glow: string;
  x: number;
  y: number;
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      className="absolute z-10"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ opacity: 0, scale: 0.3, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.3, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group relative">
        <div
          className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-wide text-ink transition-all duration-300 sm:px-4 sm:py-2 sm:text-xs"
          style={{
            borderColor: `${color}40`,
            background: `linear-gradient(135deg, var(--palette-cream) 0%, var(--palette-sand) 100%)`,
            boxShadow: `0 1px 3px rgba(0,0,0,0.06)`,
          }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
            style={{ background: color }}
          />
          <span className="whitespace-nowrap">{label}</span>
        </div>

        {/* Hover tooltip */}
        <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1">
          <div
            className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[10px] font-medium shadow-lg sm:text-xs"
            style={{
              background: color,
              color: "var(--palette-cream)",
              boxShadow: `0 4px 20px ${glow}`,
            }}
          >
            {hint}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// CATEGORY NODE
// ============================================================
function CategoryNode({
  meta,
  catKey,
  x,
  y,
  delay,
  inView,
  isActive,
  onHover,
}: {
  meta: CategoryMeta;
  catKey: CategoryKey;
  x: number;
  y: number;
  delay: number;
  inView: boolean;
  isActive: boolean;
  onHover: (key: CategoryKey | null) => void;
}) {
  const label = useLanguage().lang === "en" ? meta.labelEn : meta.labelEs;

  return (
    <motion.div
      className="absolute z-20"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ opacity: 0, scale: 0.2, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.2, y: 30 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => onHover(catKey)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="group relative cursor-pointer">
        {/* Glow ring */}
        <div
          className="absolute -inset-2 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle, ${meta.glow} 0%, transparent 70%)`,
          }}
        />

        {/* Node body */}
        <div
          className="relative flex flex-col items-center gap-1 rounded-xl border-2 px-5 py-3 transition-all duration-300 sm:px-7 sm:py-4"
          style={{
            borderColor: isActive ? meta.color : `${meta.color}50`,
            background: isActive
              ? `linear-gradient(135deg, ${meta.color}15 0%, ${meta.color}08 100%)`
              : "var(--palette-cream)",
            boxShadow: isActive ? `0 0 24px ${meta.glow}, 0 4px 16px rgba(0,0,0,0.08)` : "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <span className="text-lg sm:text-2xl">{meta.icon}</span>
          <span
            className="font-display text-[11px] font-bold tracking-widest uppercase sm:text-xs"
            style={{ color: meta.color }}
          >
            {label}
          </span>
          <span className="text-[9px] font-medium text-fog sm:text-[10px]">
            {meta.skills.length} skills
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// ROOT NODE
// ============================================================
function RootNode({
  x,
  y,
  delay,
  inView,
  title,
  subtitle,
}: {
  x: number;
  y: number;
  delay: number;
  inView: boolean;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      className="absolute z-30"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ opacity: 0, scale: 0.1 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.1 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative">
        {/* Outer glow */}
        <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-gold/20 via-terracotta/10 to-gold/20 blur-xl" />

        {/* Node */}
        <div className="relative flex flex-col items-center rounded-full border-2 border-gold/40 bg-gradient-to-br from-cream via-bone to-sand px-6 py-4 shadow-[0_0_40px_rgba(217,179,108,0.2),0_8px_32px_rgba(0,0,0,0.08)] sm:px-10 sm:py-6">
          <span className="font-display text-base font-bold tracking-widest uppercase text-terracotta sm:text-xl">
            {title}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-fog sm:text-xs">
            {subtitle}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export function SkillTree() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null);

  const layout = useMemo(() => computeLayout(), []);

  const connections = useMemo(() => {
    const lines: {
      from: Pos;
      to: Pos;
      color: string;
      delay: number;
    }[] = [];

    CATEGORY_ORDER.forEach((cat, ci) => {
      const meta = CATEGORIES[cat];

      // Root -> Category
      lines.push({
        from: layout.root,
        to: layout.catPositions[cat],
        color: meta.color,
        delay: 0.3 + ci * 0.12,
      });

      // Category -> Skills
      const skillPos = layout.skillPositions[cat] || [];
      skillPos.forEach((pos, si) => {
        lines.push({
          from: layout.catPositions[cat],
          to: pos,
          color: meta.color,
          delay: 0.6 + ci * 0.12 + si * 0.06,
        });
      });
    });

    return lines;
  }, [layout]);

  return (
    <div ref={sectionRef} className="relative">
      {/* Background texture */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 45%, var(--palette-cream) 0%, var(--palette-sand) 50%, var(--palette-sand) 100%)",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--palette-ink) 1px, transparent 1px), linear-gradient(90deg, var(--palette-ink) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <Particles inView={inView} />

      {/* SVG Connections */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ zIndex: 5 }}
      >
        {connections.map((conn, i) => (
          <ConnectionLine
            key={i}
            from={conn.from}
            to={conn.to}
            color={conn.color}
            delay={conn.delay}
            inView={inView}
          />
        ))}
      </svg>

      {/* Root node */}
      <RootNode
        x={layout.root.x}
        y={layout.root.y}
        delay={0.1}
        inView={inView}
        title={t.skills.title}
        subtitle={`${Object.values(CATEGORIES).reduce((a, c) => a + c.skills.length, 0)} ${lang === "es" ? "habilidades" : "skills"} · 4 ${lang === "es" ? "ramas" : "branches"}`}
      />

      {/* Category nodes */}
      {CATEGORY_ORDER.map((cat, i) => (
        <CategoryNode
          key={cat}
          meta={CATEGORIES[cat]}
          catKey={cat}
          x={layout.catPositions[cat].x}
          y={layout.catPositions[cat].y}
          delay={0.35 + i * 0.12}
          inView={inView}
          isActive={activeCategory === cat}
          onHover={setActiveCategory}
        />
      ))}

      {/* Skill nodes */}
      {CATEGORY_ORDER.map((cat, ci) =>
        CATEGORIES[cat].skills.map((skill, si) => {
          const pos = layout.skillPositions[cat]?.[si];
          if (!pos) return null;
          return (
            <SkillNode
              key={`${cat}-${si}`}
              label={skill[lang]}
              hint={skill.hint}
              color={CATEGORIES[cat].color}
              glow={CATEGORIES[cat].glow}
              x={pos.x}
              y={pos.y}
              delay={0.6 + ci * 0.12 + si * 0.06}
              inView={inView}
            />
          );
        })
      )}
    </div>
  );
}
