import { useState } from "react";

export default function BookingForm({
    defaultTime,
    defaultResource,
    onSubmit,
}: {
    defaultTime?: string;
    defaultResource?: string;
    onSubmit?: (payload: any) => void | Promise<any>;
}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const canSubmit = !!name && !!email && !!defaultTime && !!defaultResource;

    async function submit() {
        setLocalError(null);
        if (!canSubmit) {
            setLocalError("Please fill name, email and select a slot");
            return;
        }
        // basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setLocalError("Please enter a valid email address");
            return;
        }
        try {
            setSubmitting(true);
            const result = onSubmit?.({
                name,
                email,
                time: defaultTime,
                resource: defaultResource,
            });
            if (result && typeof (result as Promise<any>).then === "function") {
                await result;
            }
            // clear form on success
            setName("");
            setEmail("");
        } catch (err: any) {
            setLocalError(err?.message || String(err));
        } finally {
            setSubmitting(false);
        }
    }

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
                    disabled={submitting}
                />
                <input
                    placeholder="Email"
                    className="border rounded p-2 focus:ring-2 focus:ring-blue-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting}
                />
                {localError && (
                    <div className="text-xs text-red-600">{localError}</div>
                )}
                <button
                    type="button"
                    disabled={!canSubmit || submitting}
                    className={`rounded px-4 py-2 font-medium ${
                        canSubmit && !submitting
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                    onClick={submit}
                >
                    {submitting ? "Booking..." : "Confirm Booking"}
                </button>
            </div>
        </div>
    );
}
