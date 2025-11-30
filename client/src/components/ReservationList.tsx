import React from "react";

export default function ReservationList({
    bookings = [],
    onCancel,
}: {
    bookings?: any[];
    onCancel?: (id: string) => void;
}) {
    return (
        <div className="p-4 bg-white shadow-sm rounded-md mt-4">
            <div className="text-sm font-semibold text-gray-700">
                Reservations
            </div>
            <ul className="mt-3 space-y-3">
                {bookings.length === 0 && (
                    <li className="text-sm text-gray-500">No reservations</li>
                )}
                {bookings.map((b) => (
                    <li
                        key={b.id}
                        className="flex justify-between items-start border rounded-lg p-3"
                    >
                        <div>
                            <div className="text-sm font-semibold text-gray-800">
                                {b.name} — {b.resource}
                            </div>
                            <div className="text-xs text-gray-600 mt-1">
                                {b.date} @ {b.time}
                            </div>
                            <div className="text-xs text-gray-500">
                                {b.email}
                            </div>
                        </div>
                        <div className="ml-4">
                            <button
                                className="text-red-600 hover:underline"
                                onClick={() => onCancel?.(b.id)}
                            >
                                Cancel
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
