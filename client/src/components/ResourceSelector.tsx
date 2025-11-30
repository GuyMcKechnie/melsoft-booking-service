import React from "react";

export default function ResourceSelector({
    resources = ["Table 1", "Table 2", "Room A"],
    value,
    onChange,
}: {
    resources?: string[];
    value?: string;
    onChange?: (v: string) => void;
}) {
    return (
        <div className="p-4 bg-white shadow-sm rounded-md">
            <label className="block text-sm font-semibold text-gray-700">
                Resource
            </label>
            <select
                className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white focus:ring-2 focus:ring-blue-200"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            >
                {resources.map((r) => (
                    <option key={r} value={r}>
                        {r}
                    </option>
                ))}
            </select>
        </div>
    );
}
