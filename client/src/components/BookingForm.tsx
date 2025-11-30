import React, { useState } from "react";

export default function BookingForm({
    defaultTime,
    defaultResource,
    onSubmit,
}: {
    defaultTime?: string;
    defaultResource?: string;
    onSubmit?: (payload: any) => void;
}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    return (
        <div className="p-2 border-t mt-2">
            <div className="text-sm font-medium text-gray-700">Booking</div>
            <div className="mt-2">
                <div className="text-sm text-gray-600">
                    Resource: {defaultResource}
                </div>
                <div className="text-sm text-gray-600">Time: {defaultTime}</div>
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2">
                <input
                    placeholder="Full name"
                    className="border rounded p-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    placeholder="Email"
                    className="border rounded p-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button
                    className="bg-green-500 text-white rounded px-4 py-2"
                    onClick={() =>
                        onSubmit?.({
                            name,
                            email,
                            time: defaultTime,
                            resource: defaultResource,
                        })
                    }
                >
                    Confirm Booking
                </button>
            </div>
        </div>
    );
}
