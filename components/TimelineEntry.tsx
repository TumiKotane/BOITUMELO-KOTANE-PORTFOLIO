import { HiBriefcase, HiAcademicCap } from "react-icons/hi2";
import type { TimelineItem } from "@/types";

interface TimelineEntryProps {
  item: TimelineItem;
  isLast?: boolean;
}

export default function TimelineEntry({ item, isLast = false }: TimelineEntryProps) {
  const isWork = item.type === "work";

  return (
    <div className="relative flex gap-4">
      {/* Timeline column: icon + connector */}
      <div className="flex flex-col items-center">
        {/* Icon circle */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isWork ? "bg-accent/20 text-accent" : "bg-accent-hover/20 text-accent-hover"
          }`}
        >
          {isWork ? (
            <HiBriefcase className="h-5 w-5" aria-hidden="true" />
          ) : (
            <HiAcademicCap className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        {/* Vertical connector line */}
        {!isLast && (
          <div className="w-0.5 flex-1 bg-border" aria-hidden="true" />
        )}
      </div>

      {/* Content */}
      <div className="pb-8">
        {/* Type label */}
        <span className="text-xs font-medium uppercase tracking-wider text-accent">
          {isWork ? "Work" : "Education"}
        </span>

        {/* Role / Qualification title */}
        <h3 className="mt-1 text-lg font-semibold text-text-primary">
          {item.title}
        </h3>

        {/* Organization and date range */}
        <p className="mt-0.5 text-sm text-text-secondary">
          {item.organization} &middot; {item.dateRange}
        </p>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {item.description}
        </p>
      </div>
    </div>
  );
}
