import { TimelineItem } from "@/types";

/**
 * Sorts timeline entries so that all work entries appear before all education entries.
 * Within each group, the original order is preserved (stable sort).
 * The data is expected to already be in reverse chronological order within each type.
 */
export function sortTimelineEntries(items: TimelineItem[]): TimelineItem[] {
  return [
    ...items.filter((item) => item.type === "work"),
    ...items.filter((item) => item.type === "education"),
  ];
}
