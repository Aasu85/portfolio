import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onContactClick: () => void;
}

const ANKITA_PORTRAIT_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_10.24.10_AM_efd26507.jpeg';

export function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section
      className="relative h-screen min-h-[640px] w-full flex flex-col justify-between bg-[#0C0C0C] overflow-hidden"
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={ANKITA_PORTRAIT_SRC}
          alt="Ankita, Reporting Analyst"
          className="w-full h-full object-cover object-[50%_32%] select-none"
          draggable={false}
        />
        {/* Measured scrim for crisp foreground legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/70 via-[#0C0C0C]/25 to-[#0C0C0C]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/55 to-transparent"
        />
      </div>

      {/* Top Navigation (Foreground) */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-20">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="#about"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70"
          >
            About
          </a>
          <a
            href="#services"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70"
          >
            Services
          </a>
          <a
            href="#projects"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onContactClick}
            className="cursor-pointer bg-transparent border-0 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Foreground Centerpiece Headline */}
      <div className="relative z-20 mt-auto mb-6 sm:mb-10 px-6 md:px-10 text-center">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.9] whitespace-nowrap w-full text-[13vw] sm:text-[12vw] md:text-[11vw] lg:text-[10.5vw] drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)] select-none">
            I&rsquo;m Ankita
          </h1>
          <p
            className="mt-2 sm:mt-3 font-semibold uppercase tracking-[0.22em] text-[#D7E2EA] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
            style={{ fontSize: 'clamp(0.95rem, 2.4vw, 2.25rem)' }}
          >
            &mdash; Reporting Analyst
          </p>
        </FadeIn>
      </div>

      {/* Bottom Bar (Foreground) */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <div className="flex flex-col gap-1.5">
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[185px] sm:max-w-[260px] md:max-w-[320px]"
              style={{ fontSize: 'clamp(0.75rem, 1.35vw, 1.35rem)' }}
            >
              turning complex operational data into clear, actionable insights
            </p>
            <a
              href="mailto:ankiyad4567@gmail.com"
              className="text-xs sm:text-sm text-[#D7E2EA]/85 hover:text-white transition-colors tracking-wide"
            >
              ankiyad4567@gmail.com
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <Magnet>
            <ContactButton onClick={onContactClick} />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
