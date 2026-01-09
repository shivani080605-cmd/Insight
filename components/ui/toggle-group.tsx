"use client";

import clsx from "clsx";

interface ToggleOption {
  label: string;
  value: string;
  icon?: string;
}

interface ToggleGroupProps {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function ToggleGroup({
  options,
  value,
  onChange,
  className,
}: ToggleGroupProps) {
  return (
    <div
      role="group"
      className={clsx(
        "inline-flex rounded-xl border border-gray-200 bg-gray-100 p-1",
        className
      )}
    >
      {options.map((option) => {
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={clsx(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-purple-500",
              active
                ? "bg-purple-600 text-white shadow"
                : "text-gray-600 hover:bg-gray-200"
            )}
          >
            {option.icon && <span>{option.icon}</span>}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
