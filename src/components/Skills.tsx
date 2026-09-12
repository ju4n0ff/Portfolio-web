import { useMemo } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { IconCloud } from "@/components/ui/icon-cloud";

interface SkillInfo {
  slug: string;
  es: string;
  en: string;
  personalEs: string;
  personalEn: string;
}

const SKILLS: Record<string, SkillInfo[]> = {
  frontend: [
    { slug: "react", es: "Componentes y Hooks con agilidad", en: "Components & Hooks, agile", personalEs: "Lo uso para interfaces reactivas y modulares", personalEn: "I use it for reactive, modular interfaces" },
    { slug: "angular", es: "Apps empresariales escalables", en: "Scalable enterprise apps", personalEs: "Mi framework para proyectos grandes y organizados", personalEn: "My framework for large, structured projects" },
    { slug: "javascript", es: "Interactividad en la web", en: "Web interactivity", personalEs: "El lenguaje que domina mi día a día en frontend", personalEn: "The language that dominates my daily frontend work" },
    { slug: "typescript", es: "Tipado seguro, menos bugs", en: "Safe typing, fewer bugs", personalEs: "Imprescindible para código mantenible y confiable", personalEn: "Essential for maintainable, reliable code" },
    { slug: "tailwindcss", es: "Diseño ágil con utilidades", en: "Agile utility-first styling", personalEs: "Mi elección para estilizar rápido sin salir del JSX", personalEn: "My go-to for fast styling without leaving JSX" },
    { slug: "html5", es: "Estructura semántica accesible", en: "Semantic, accessible structure", personalEs: "La base de toda buena web, sin atajos", personalEn: "The foundation of every good web, no shortcuts" },
    { slug: "css3", es: "Estilos precisos y modernos", en: "Precise, modern styling", personalEs: "Para animaciones y layouts que Tailwind no cubre", personalEn: "For animations and layouts Tailwind doesn't cover" },
    { slug: "bootstrap", es: "UIs rápidas y responsivas", en: "Fast, responsive UIs", personalEs: "Útil cuando necesito prototipar en tiempo récord", personalEn: "Handy when I need to prototype in record time" },
  ],
  backend: [
    { slug: "spring", es: "APIs robustas y seguras", en: "Robust, secure APIs", personalEs: "Mi stack preferido para backends empresariales", personalEn: "My preferred stack for enterprise backends" },
    { slug: "java", es: "Lenguaje robusto y escalable", en: "Robust, scalable language", personalEs: "El lenguaje donde aprendí a programar bien", personalEn: "The language where I learned to code properly" },
    { slug: "python", es: "Versatilidad y automatización", en: "Versatility and automation", personalEs: "Para scripts, automatización y datos", personalEn: "For scripts, automation, and data" },
    { slug: "postgresql", es: "Datos confiables y consistentes", en: "Reliable, consistent data", personalEs: "Mi base de datos relacional de confianza", personalEn: "My trusted relational database" },
    { slug: "mongodb", es: "Modelos flexibles no relacionales", en: "Flexible document data", personalEs: "Para cuando el esquema evoluciona rápido", personalEn: "When the schema needs to evolve fast" },
    { slug: "mysql", es: "Modelado relacional clásico", en: "Classic relational modeling", personalEs: "Sólido y probado para apps tradicionales", personalEn: "Solid and proven for traditional apps" },
  ],
  tools: [
    { slug: "git", es: "Control de versiones limpio", en: "Clean version control", personalEs: "No imagino trabajar sin él", personalEn: "I can't imagine working without it" },
    { slug: "github", es: "Colaboración en código", en: "Code collaboration", personalEs: "Donde vivo mi código abierto y colaboro", personalEn: "Where my open source lives and I collaborate" },
    { slug: "figma", es: "Prototipos y diseño UI", en: "UI design & prototyping", personalEs: "Puente entre la idea visual y el código", personalEn: "Bridge between the visual idea and the code" },
    { slug: "docker", es: "Entornos reproducibles", en: "Reproducible environments", personalEs: "Infraestructura como código, sin excusas", personalEn: "Infrastructure as code, no excuses" },
    { slug: "vercel", es: "Deploys instantáneos", en: "Instant deploys", personalEs: "Mi plataforma de deploy por defecto", personalEn: "My default deployment platform" },
    { slug: "visualstudiocode", es: "Mi editor de confianza", en: "My go-to editor", personalEs: "Extensiones, terminal y flujo de trabajo diario", personalEn: "Extensions, terminal, and daily workflow" },
  ],
  mindset: [
    { slug: "linkedin", es: "Conexiones profesionales", en: "Professional connections", personalEs: "Red profesional y crecimiento continuo", personalEn: "Professional network and continuous growth" },
  ],
};

const SKILL_LABELS: Record<string, { es: string; en: string }> = {
  react: { es: "React", en: "React" },
  angular: { es: "Angular", en: "Angular" },
  javascript: { es: "JavaScript", en: "JavaScript" },
  typescript: { es: "TypeScript", en: "TypeScript" },
  tailwindcss: { es: "TailwindCSS", en: "TailwindCSS" },
  html5: { es: "HTML", en: "HTML" },
  css3: { es: "CSS", en: "CSS" },
  bootstrap: { es: "Bootstrap", en: "Bootstrap" },
  spring: { es: "Spring Boot", en: "Spring Boot" },
  java: { es: "Java", en: "Java" },
  python: { es: "Python", en: "Python" },
  postgresql: { es: "PostgreSQL", en: "PostgreSQL" },
  mongodb: { es: "MongoDB", en: "MongoDB" },
  mysql: { es: "MySQL", en: "MySQL" },
  git: { es: "Git", en: "Git" },
  github: { es: "GitHub", en: "GitHub" },
  figma: { es: "Figma", en: "Figma" },
  docker: { es: "Docker", en: "Docker" },
  vercel: { es: "Vercel", en: "Vercel" },
  visualstudiocode: { es: "VS Code", en: "VS Code" },
  linkedin: { es: "LinkedIn", en: "LinkedIn" },
};

export function Skills() {
  const { lang, t } = useLanguage();

  const allSkills = useMemo(() => Object.values(SKILLS).flat(), []);

  const images = useMemo(
    () => allSkills.map((s) => `https://cdn.simpleicons.org/${s.slug}/${s.slug}`),
    [allSkills]
  );

  const labels = useMemo(
    () => allSkills.map((s) => SKILL_LABELS[s.slug]?.[lang] ?? s.slug),
    [allSkills, lang]
  );

  const descriptions = useMemo(
    () => allSkills.map((s) => s[lang]),
    [allSkills, lang]
  );

  const personal = useMemo(
    () => allSkills.map((s) => lang === "es" ? s.personalEs : s.personalEn),
    [allSkills, lang]
  );

  return (
    <section id="skills" className="border-t border-line bg-sand/30">
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-12">
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} />
      </div>

      <Reveal className="mt-8 sm:mt-10">
        <div className="flex justify-center overflow-hidden px-4">
          <IconCloud images={images} labels={labels} descriptions={descriptions} personal={personal} />
        </div>
      </Reveal>
    </section>
  );
}
