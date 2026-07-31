"use client";

import { useState } from "react";

interface FloatingLabelFieldProps {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
}

export default function FloatingLabelField({
  id,
  label,
  type = "text",
  required = false,
  rows,
  options,
}: FloatingLabelFieldProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const active = focused || value.length > 0;

  const baseInputClass =
    "w-full px-0 pt-6 pb-2 bg-transparent border-b border-charcoal/15 text-charcoal text-sm font-body focus-visible:outline-none focus-visible:border-burgundy transition-colors duration-300";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-0 transition-all duration-300 pointer-events-none text-meta ${
          active
            ? "top-0 text-[9px] text-burgundy"
            : "top-4 text-[10px] text-muted"
        }`}
      >
        {label}
      </label>

      {rows ? (
        <textarea
          id={id}
          name={id}
          rows={rows}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${baseInputClass} resize-none`}
        />
      ) : options ? (
        <select
          id={id}
          name={id}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${baseInputClass} appearance-none cursor-pointer`}
        >
          <option value="" disabled hidden />
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseInputClass}
        />
      )}
    </div>
  );
}
