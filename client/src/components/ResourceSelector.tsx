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
        <div className="p-2">
            <label className="block text-sm font-medium text-gray-700">
                Resource
            </label>
            <select
                className="mt-1 block w-full rounded-md border-gray-300"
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
