import { TriangleAlert } from "lucide-react";

type AlertBadgeProps = {
  label: string;
};

export function AlertBadge({ label }: AlertBadgeProps) {
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className="flex size-7 flex-none items-center justify-center rounded-full bg-alert-caution-soft text-alert-caution"
    >
      <TriangleAlert
        className="size-[15px]"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    </span>
  );
}
