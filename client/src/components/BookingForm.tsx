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

    const canSubmit = !!name && !!email && !!defaultTime && !!defaultResource;

    return (
        <div className="p-4 bg-white shadow-sm rounded-md mt-4">
            <div className="text-sm font-semibold text-gray-700">Booking</div>
            <div className="mt-2 text-sm text-gray-600">
                <div>
                    Resource:{" "}
                    <span className="font-medium text-gray-800">
                        {defaultResource || "-"}
                    </span>
                </div>
                <div>
                    Time:{" "}
                    <span className="font-medium text-gray-800">
                        {defaultTime || "-"}
                    </span>
                </div>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2">
                <input
                    placeholder="Full name"
                    className="border rounded p-2 focus:ring-2 focus:ring-blue-200"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    placeholder="Email"
                    className="border rounded p-2 focus:ring-2 focus:ring-blue-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button
                    disabled={!canSubmit}
                    className={`rounded px-4 py-2 font-medium ${
                        canSubmit
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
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
