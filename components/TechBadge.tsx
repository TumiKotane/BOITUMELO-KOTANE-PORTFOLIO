import { Skill } from "@/types";
import { iconMap } from "@/utils/iconMap";

interface TechBadgeProps {
  skill: Skill;
}

export function TechBadge({ skill }: TechBadgeProps) {
  const Icon = iconMap[skill.icon];

  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 transition-colors duration-200 hover:border-accent">
      {Icon && (
        <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      )}
      <span className="text-sm text-text-primary">{skill.name}</span>
    </div>
  );
}

export default TechBadge;
