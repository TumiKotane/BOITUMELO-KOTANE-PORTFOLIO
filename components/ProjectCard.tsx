"use client";

import { useState } from "react";
import Image from "next/image";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number; // for stagger delay calculation
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  const linkUrl = project.liveUrl || project.githubUrl;

  // Truncate description to 150 characters
  const displayDescription =
    project.description.length > 150
      ? project.description.slice(0, 147) + "..."
      : project.description;

  return (
    <div
      className="bg-surface border border-border rounded-lg overflow-hidden transition-transform transition-shadow duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)]"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Image with 16:9 aspect ratio */}
      <div className="relative w-full aspect-video">
        {imageError ? (
          <div className="w-full h-full bg-surface flex items-center justify-center p-4">
            <span className="text-text-secondary text-sm text-center">
              {project.imageAlt}
            </span>
          </div>
        ) : (
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-text-primary font-semibold text-lg mb-2">
          {project.title}
        </h3>

        <p className="text-text-secondary text-sm mb-4 leading-relaxed">
          {displayDescription}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium rounded bg-accent/10 text-accent border border-accent/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Conditional external link */}
        {linkUrl && (
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition-colors duration-200"
          >
            {project.liveUrl ? "View Live" : "View on GitHub"}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
