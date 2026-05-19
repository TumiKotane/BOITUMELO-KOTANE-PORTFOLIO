"use client";

import { projects } from "@/data/projects";
import type { ProjectDetailed } from "@/data/projects";

export default function ProjectsTab() {
  return (
    <div className="p-8 overflow-y-auto h-full">
      <div className="max-w-4xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[12px] text-text-muted mb-6 font-mono">
          <span>boitumelo-kotane</span>
          <span>/</span>
          <span className="text-text-secondary">projects.js</span>
        </div>

        <h1 className="text-[2rem] font-bold text-text-primary font-sans mb-8">
          Projects
        </h1>

        {/* Projects list */}
        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectDetailed }) {
  const isDetailed = !!project.contributions;

  return (
    <div className="border border-[#2a2a4a] rounded-lg overflow-hidden bg-[#0d0d1a]/50 animate-fade-in-up hover:border-[#3a3a5a] transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      {/* Header */}
      <div className="p-5 border-b border-[#2a2a4a]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[1.3rem] font-bold text-text-primary font-sans mb-1">
              {project.title}
            </h2>
            {project.role && (
              <p className="text-[13px] text-accent font-mono mb-2">{project.role}</p>
            )}
            <p className="text-[13px] text-text-secondary font-mono leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.techTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[11px] font-mono bg-[#2a2a4a] text-text-secondary border border-[#3a3a5a] rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 mt-4">
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white text-[12px] font-medium rounded transition-colors"
            >
              🌐 Visit Website
            </a>
          )}
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#2a2a4a] hover:bg-[#3a3a5a] text-text-primary text-[12px] font-medium rounded border border-[#3a3a5a] transition-colors"
            >
              ▶ Google Play
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#2a2a4a] hover:bg-[#3a3a5a] text-text-primary text-[12px] font-medium rounded border border-[#3a3a5a] transition-colors"
            >
              ⌂ GitHub
            </a>
          )}
          {project.liveUrl && !project.websiteUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white text-[12px] font-medium rounded transition-colors"
            >
              🌐 Live
            </a>
          )}
        </div>
      </div>

      {/* Detailed contributions */}
      {isDetailed && (
        <div className="p-5">
          {/* What I Built */}
          <h3 className="text-[14px] font-semibold text-text-primary font-sans mb-3">
            What I Built
          </h3>
          <div className="space-y-2 mb-6">
            {project.contributions!.map((item, i) => (
              <div key={i} className="flex gap-2 text-[12px] font-mono">
                <span className="text-accent shrink-0 mt-0.5">→</span>
                <span className="text-text-secondary leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          {/* Technical Skills Demonstrated */}
          {project.skills && (
            <>
              <h3 className="text-[14px] font-semibold text-text-primary font-sans mb-3">
                Technical Skills Demonstrated
              </h3>
              <div className="space-y-1.5">
                {project.skills.map((skill, i) => (
                  <div key={i} className="flex gap-2 text-[12px] font-mono">
                    <span className="text-green-400 shrink-0">✓</span>
                    <span className="text-text-secondary">{skill}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
