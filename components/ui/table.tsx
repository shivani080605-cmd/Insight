"use client";

import { ReactNode } from "react";
import clsx from "clsx";

interface TableProps {
  headers: string[];
  children: ReactNode;
  className?: string;
  striped?: boolean; // optional striped rows
  hover?: boolean; // optional hover effect
}

export default function Table({
  headers,
  children,
  className,
  striped = true,
  hover = true,
}: TableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
      <table
        className={clsx(
          "w-full border-collapse text-sm text-left",
          className
        )}
      >
        <thead className="bg-purple-100">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                scope="col"
                className="px-4 py-3 font-semibold text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody
          className={clsx(
            "bg-white divide-y divide-gray-200",
            striped && "odd:bg-white even:bg-gray-50",
            hover && "hover:bg-gray-100"
          )}
        >
          {children}
        </tbody>
      </table>
    </div>
  );
}
