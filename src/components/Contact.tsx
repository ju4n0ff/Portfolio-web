import { useLanguage } from "../i18n/LanguageContext";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { QR3DTree } from "./QR3DTree";

export function Contact() {
  const { t } = useLanguage();
  const email = "juanvg.dev@gmail.com";

  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex flex-1 flex-col items-start gap-8">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
                <span aria-hidden className="h-px w-8 bg-terracotta/60" />
                {t.contact.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl font-semibold leading-[1.08] text-ink text-balance sm:text-5xl lg:text-6xl">
                {t.contact.title}
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="max-w-xl text-base leading-relaxed text-clay sm:text-lg">
                {t.contact.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex items-center gap-3"
                  aria-label={`${t.contact.emailCta}: ${email}`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-terracotta group-hover:text-terracotta">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  <span className="font-display text-lg font-semibold text-ink decoration-terracotta/60 decoration-2 underline-offset-[6px] group-hover:underline sm:text-xl">
                    {email}
                  </span>
                </a>
                <a
                  href="/JuanVega%20CV.pdf"
                  download
                  className="group inline-flex items-center gap-3"
                  aria-label={t.contact.downloadCv}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-terracotta group-hover:text-terracotta">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </span>
                  <span className="font-display text-lg font-semibold text-ink decoration-terracotta/60 decoration-2 underline-offset-[6px] group-hover:underline sm:text-xl">
                    {t.contact.downloadCv}
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <span className="text-xs font-semibold tracking-[0.28em] uppercase text-fog">
                  {t.contact.social}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/ju4n0ff"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/juanc-vega"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                </div>
                <span className="text-xs text-fog">{t.contact.location}</span>
              </div>
            </Reveal>
          </div>

          <div className="flex w-full justify-center lg:w-auto lg:justify-end">
              <QR3DTree
                url="https://juanvega.vercel.app/"
                size={240}
                treeType="araguaney"
                particleCount={4000}
              />
          </div>
        </div>
      </div>
    </section>
  );
}