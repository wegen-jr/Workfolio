
"use client";

import { useState } from "react";
import { Check, Search, X } from "lucide-react";

export interface TechnologyOption {
  id: string;
  name: string;
  category: string;
}

interface TechnologySelectorProps {
  technologies: TechnologyOption[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
}

export default function TechnologySelector({
  technologies,
  selectedIds,
  onChange,
}: TechnologySelectorProps) {
  const [search, setSearch] = useState("");

  const selectedTechnologies = technologies.filter((technology) =>
    selectedIds.includes(technology.id)
  );

  const filteredTechnologies = technologies.filter((technology) => {
    const matchesSearch =
      technology.name.toLowerCase().includes(search.toLowerCase()) ||
      technology.category.toLowerCase().includes(search.toLowerCase());

    return matchesSearch && !selectedIds.includes(technology.id);
  });

  function handleSelect(id: string) {
    onChange([...selectedIds, id]);
    setSearch("");
  }

  function handleRemove(id: string) {
    onChange(selectedIds.filter((selectedId) => selectedId !== id));
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        Technologies
      </label>

      {selectedTechnologies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedTechnologies.map((technology) => (
            <span
              key={technology.id}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-400"
            >
              {technology.name}

              <button
                type="button"
                onClick={() => handleRemove(technology.id)}
                aria-label={`Remove ${technology.name}`}
                className="hover:text-white"
              >
                <X size={13} />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search technologies..."
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500"
        />
      </div>

      <div className="max-h-48 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-900/70">
        {filteredTechnologies.length === 0 ? (
          <p className="p-4 text-center text-sm text-zinc-500">
            No matching technologies found.
          </p>
        ) : (
          filteredTechnologies.map((technology) => (
            <button
              key={technology.id}
              type="button"
              onClick={() => handleSelect(technology.id)}
              className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-zinc-800"
            >
              <div>
                <p className="text-sm text-zinc-200">
                  {technology.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {technology.category}
                </p>
              </div>

              <Check size={15} className="text-zinc-600" />
            </button>
          ))
        )}
      </div>

      <p className="text-xs text-zinc-500">
        {selectedIds.length} technology
        {selectedIds.length !== 1 ? "ies" : ""} selected
      </p>
    </div>
  );
}
