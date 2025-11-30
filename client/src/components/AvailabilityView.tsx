import React from "react";

export default function AvailabilityView({
    slots = [],
    onSelect,
    selected,
}: {
    slots?: string[];
    onSelect?: (t: string) => void;
    selected?: string | null;
}) {
    return (
        <div className="p-4 bg-white shadow-sm rounded-md">
            <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                    Available Slots
                </label>
                <div className="text-xs text-gray-500">
                    Click a slot to select
                </div>
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {slots.length === 0 && (
                    <div className="col-span-2 sm:col-span-4 text-sm text-gray-500">
                        No available slots
                    </div>
                )}
                {slots.map((s) => {
                    const isSelected = selected === s;
                    return (
                        <button
                            key={s}
                            className={`px-3 py-2 rounded-md text-sm border transition-colors ${
                                isSelected
                                    ? "bg-blue-600 text-white border-blue-700"
                                    : "bg-white text-gray-800 border-gray-200 hover:bg-blue-50"
                            }`}
                            onClick={() => onSelect?.(s)}
                        >
                            {s}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
