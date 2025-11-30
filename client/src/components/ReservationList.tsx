import React from "react";

export default function ReservationList({
    bookings = [],
    onCancel,
}: {
    bookings?: any[];
    onCancel?: (id: string) => void;
}) {
    return (
        <div className="p-2">
            <div className="text-sm font-medium text-gray-700">
                Reservations
            </div>
            <ul className="mt-2 space-y-2">
                {bookings.length === 0 && (
                    <li className="text-sm text-gray-500">No reservations</li>
                )}
                {bookings.map((b) => (
                    <li
                        key={b.id}
                        className="flex justify-between items-center border rounded p-2"
                    >
                        <div>
                            <div className="text-sm font-semibold">
                                {b.name} — {b.resource}
                            </div>
                            <div className="text-xs text-gray-600">
                                {b.date} @ {b.time} — {b.email}
                            </div>
                        </div>
                        <button
                            className="text-red-600"
                            onClick={() => onCancel?.(b.id)}
                        >
                            Cancel
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
