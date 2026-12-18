import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick: () => void;
}

export function ProjectModal({ project, onClose, onContactClick }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-[32px] sm:rounded-[44px] border border-[#D7E2EA]/30 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-4xl sm:text-5xl font-black tabular-nums text-[#D7E2EA]">
              {project.number}
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category} Project
              </p>
              <h2
                id="project-modal-title"
                className="text-xl sm:text-3xl font-medium uppercase text-white"
              >
                {project.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="cursor-pointer rounded-full border border-[#D7E2EA]/30 p-2.5 text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed max-w-2xl mb-4">
          {project.summary}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[#D7E2EA]/60 mb-6">
          {project.deliverables.map((item, i) => (
            <span key={item} className="inline-flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <img
            src={project.col1Img1}
            alt={`${project.name} detail 1`}
            referrerPolicy="no-referrer"
            className="w-full h-56 sm:h-64 object-cover rounded-[28px] bg-[#161616]"
          />
          <img
            src={project.col1Img2}
            alt={`${project.name} detail 2`}
            referrerPolicy="no-referrer"
            className="w-full h-56 sm:h-64 object-cover rounded-[28px] bg-[#161616]"
          />
          <img
            src={project.col2Img}
            alt={`${project.name} main view`}
            referrerPolicy="no-referrer"
            className="w-full h-56 sm:h-64 object-cover rounded-[28px] bg-[#161616]"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onContactClick();
            }}
            className="contact-btn cursor-pointer rounded-full px-7 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white"
          >
            Inquire About Similar Work
          </button>
        </div>
      </div>
    </div>
  );
}
