import React from "react";

export default function DatePicker({
    value,
    onChange,
}: {
    value?: string;
    onChange?: (v: string) => void;
}) {
    return (
        <div className="p-4 bg-white shadow-sm rounded-md mt-3">
            <label className="block text-sm font-semibold text-gray-700">
                Date
            </label>
            <input
                type="date"
                className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white focus:ring-2 focus:ring-blue-200"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
        </div>
    );
}
