import React from "react";

export default function AvailabilityView({
    slots = [],
    onSelect,
}: {
    slots?: string[];
    onSelect?: (t: string) => void;
}) {
    return (
        <div className="p-2">
            <label className="block text-sm font-medium text-gray-700">
                Available Slots
            </label>
            <div className="mt-2 grid grid-cols-4 gap-2">
                {slots.length === 0 && (
                    <div className="col-span-4 text-sm text-gray-500">
                        No available slots
                    </div>
                )}
                {slots.map((s) => (
                    <button
                        key={s}
                        className="px-3 py-2 bg-blue-100 rounded hover:bg-blue-200"
                        onClick={() => onSelect?.(s)}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}
