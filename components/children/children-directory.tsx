"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { ChildCard } from "@/components/children/child-card";
import type { Child } from "@/lib/mock-children";

function normalize(value: string): string {
  return value
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

type ChildrenDirectoryProps = {
  roomLabel: string;
  kids: Child[];
  referenceDate: string;
};

export function ChildrenDirectory({
  roomLabel,
  kids: children,
  referenceDate,
}: ChildrenDirectoryProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = normalize(query.trim());
  const visibleChildren = normalizedQuery
    ? children.filter((child) =>
        normalize(child.name).includes(normalizedQuery),
      )
    : children;

  return (
    <section>
      <div className="mb-[22px] flex items-center gap-[11px] rounded-[14px] border border-line bg-surface px-4 py-3">
        <Search className="size-[18px] flex-none text-photo-ink" />
        <label htmlFor="child-search" className="sr-only">
          Buscar niño
        </label>
        <input
          id="child-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar niño…"
          className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-ink placeholder:text-placeholder focus:outline-none"
        />
      </div>

      <div className="mb-3.5 flex items-center gap-3">
        <h2 className="font-display text-[12.5px] font-semibold tracking-[0.8px] text-ink">
          {roomLabel.toUpperCase()}
        </h2>
        <span className="text-[13px] text-placeholder">
          {visibleChildren.length}{" "}
          {visibleChildren.length === 1 ? "niño" : "niños"}
        </span>
        <span className="h-px flex-1 bg-divider" />
      </div>

      {visibleChildren.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {visibleChildren.map((child) => (
            <li key={child.id} className="min-w-0">
              <ChildCard child={child} referenceDate={referenceDate} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-8 text-center text-sm text-muted">
          No encontramos niños con ese nombre.
        </p>
      )}
    </section>
  );
}
