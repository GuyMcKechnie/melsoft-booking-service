import React from "react";

export default function DatePicker({
    value,
    onChange,
}: {
    value?: string;
    onChange?: (v: string) => void;
}) {
    return (
        <div className="p-2">
            <label className="block text-sm font-medium text-gray-700">
                Date
            </label>
            <input
                type="date"
                className="mt-1 block w-full rounded-md border-gray-300"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
        </div>
    );
}
