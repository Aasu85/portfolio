import { useRef } from 'react';
import { type MotionValue, motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { Magnet } from './Magnet';

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  deliverables: string[];
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Revenue & Margin Suite',
    category: 'Enterprise BI',
    summary:
      'Executive P&L and regional margin reporting workspace unifying ERP and CRM streams with automated daily variance alerts.',
    deliverables: ['Power BI', 'SQL Data Modeling', 'Executive KPIs'],
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    number: '02',
    name: 'Automated SLA Tracker',
    category: 'Operations',
    summary:
      'End-to-end throughput and SLA compliance pipeline replacing manual weekly spreadsheets with scheduled reconciliation checks.',
    deliverables: ['Automated Reporting', 'Python ETL', 'Data Quality'],
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    number: '03',
    name: 'Cohort & Retention Hub',
    category: 'Analytics',
    summary:
      'Customer retention cohort model and funnel attribution report surfacing lifetime value drivers across quarterly segments.',
    deliverables: ['Cohort Analysis', 'Tableau', 'Executive Storytelling'],
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  onSelectProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  progress,
  range,
  targetScale,
  onSelectProject,
}: StickyProjectCardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center">
      <div className="sticky top-24 md:top-32 w-full max-w-6xl">
        <motion.article
          style={{
            scale,
            top: `${index * 28}px`,
            transformOrigin: 'top center',
          }}
          className="relative rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
        >
          {/* Top Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-6">
            <div className="flex items-center gap-4 sm:gap-8 md:gap-10">
              <span
                className="font-black leading-none text-[#D7E2EA] tabular-nums shrink-0"
                style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}
              >
                {project.number}
              </span>

              <div className="flex flex-col gap-1">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.category}
                </span>
                <h3
                  className="font-medium uppercase text-[#D7E2EA] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="shrink-0">
              <Magnet>
                <LiveProjectButton onClick={() => onSelectProject(project)} />
              </Magnet>
            </div>
          </div>

          {/* Bottom Row: Two-Column Image Grid */}
          <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch">
            {/* Left Column (40% width): 2 stacked images */}
            <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
              <img
                src={project.col1Img1}
                alt={`${project.name} preview 1`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1Img2}
                alt={`${project.name} preview 2`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>

            {/* Right Column (60% width): 1 tall image */}
            <div className="w-full md:w-[60%] flex">
              <img
                src={project.col2Img}
                alt={`${project.name} showcase`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
                style={{
                  height: 'clamp(240px, calc(16vw + 22vw + 1rem), 586px)',
                }}
              />
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative pb-16 sm:pb-24">
        {PROJECTS.map((project, index) => {
          const targetScale = 1 - (PROJECTS.length - 1 - index) * 0.03;
          const start = index / PROJECTS.length;
          return (
            <StickyProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              range={[start, 1]}
              targetScale={targetScale}
              onSelectProject={onSelectProject}
            />
          );
        })}
      </div>
    </section>
  );
}
