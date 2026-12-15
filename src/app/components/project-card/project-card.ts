import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LiveCheck, Project, ProjectStatus } from '../../models/project';

const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  wip: 'In progress',
  completed: 'Completed',
  archived: 'Archived',
};

/** How many technology chips the card shows before collapsing the rest into "+N". */
const MAX_TAGS = 6;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-11" → "Nov 2025". Formatted by hand: no timezone shifts, no locale data. */
function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return month >= 1 && month <= 12 ? `${MONTHS[month - 1]} ${year}` : String(year);
}

@Component({
  selector: 'app-project-card',
  imports: [DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly check = input<LiveCheck | null>(null);
  readonly checkedAt = input<string | null>(null);

  /** The status badge only shows when the project is not simply "live". */
  protected readonly statusLabel = computed(() => {
    const status = this.project().status;
    return status && status !== 'live' ? STATUS_LABELS[status] : null;
  });

  protected readonly title = computed(() => this.project().title || this.project().name);

  /** "Smart City Parking System" → "SCP": the cover shown when a project has no screenshot. */
  protected readonly initials = computed(() =>
    this.title()
      .split(/[\s-]+/)
      .filter((word) => /^\p{L}/u.test(word))
      .slice(0, 3)
      .map((word) => word[0].toUpperCase())
      .join(''),
  );

  /** "Nov 2025 – Oct 2026", "Mar 2026 – present", or null when there is no start date. */
  protected readonly period = computed(() => {
    const { startDate, endDate } = this.project();
    if (!startDate) return null;
    const start = formatMonth(startDate);
    if (!endDate) return `${start} – present`;
    const end = formatMonth(endDate);
    return start === end ? start : `${start} – ${end}`;
  });

  protected readonly visibleTags = computed(() => this.project().technologies.slice(0, MAX_TAGS));
  protected readonly hiddenTags = computed(() => this.project().technologies.slice(MAX_TAGS));
}
