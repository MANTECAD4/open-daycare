import { AlertBadge } from "@/components/ui/alert-badge";
import { Avatar } from "@/components/ui/avatar";
import { getAgeYears } from "@/lib/age";
import type { Child } from "@/lib/mock-children";

function getParentsLabel(linkedParents: number): string {
  if (linkedParents === 0) {
    return "sin padres vinculados";
  }

  if (linkedParents === 1) {
    return "1 padre vinculado";
  }

  return `${linkedParents} padres vinculados`;
}

type ChildCardProps = {
  child: Child;
  referenceDate: string;
};

export function ChildCard({ child, referenceDate }: ChildCardProps) {
  const ageYears = getAgeYears(child.birthDate, referenceDate);
  const subtitle = `${ageYears} años · ${getParentsLabel(child.linkedParents)}`;
  const alertLabel = child.considerations.map(({ label }) => label).join(" · ");

  return (
    <article className="flex min-w-0 items-center gap-3.5 rounded-[18px] border border-line bg-surface p-4 shadow-card">
      <Avatar initials={child.initials} accent={child.accent} size="xl" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-[16px] font-semibold leading-tight text-ink">
          {child.name}
        </h3>
        <p className="mt-0.5 truncate text-[13px] text-placeholder">
          {subtitle}
        </p>
      </div>
      {child.considerations.length > 0 ? (
        <AlertBadge label={alertLabel} />
      ) : null}
    </article>
  );
}
