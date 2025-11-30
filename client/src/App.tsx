import { useState, useEffect } from "react";
import ResourceSelector from "./components/ResourceSelector";
import DatePicker from "./components/DatePicker";
import AvailabilityView from "./components/AvailabilityView";
import BookingForm from "./components/BookingForm";
import ReservationList from "./components/ReservationList";
import {
    getSlots,
    createBooking,
    getBookings,
    cancelBooking,
} from "./services/api";

function App() {
    const [resource, setResource] = useState<string>("Table 1");
    const [date, setDate] = useState<string>("");
    const [slots, setSlots] = useState<string[]>([]);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function load() {
            if (!date) return;
            setLoading(true);
            setError(null);
            try {
                const res = await getSlots(date, resource);
                setSlots(res.slots || []);
                const b = await getBookings(date, resource);
                setBookings(b || []);
            } catch (err: any) {
                setError(err?.message || String(err));
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [date, resource]);

    async function handleSubmit(payload: any) {
        if (!date || !selectedTime) return setError("Select date and time");
        setError(null);
        try {
            const created = await createBooking({
                ...payload,
                date,
                time: selectedTime,
            });
            // refresh slots and bookings
            const res = await getSlots(date, resource);
            setSlots(res.slots || []);
            const b = await getBookings(date, resource);
            setBookings(b || []);
            setSelectedTime(null);
            console.log("created", created);
        } catch (err: any) {
            setError(err?.message || String(err));
        }
    }

    async function handleCancel(id: string) {
        try {
            await cancelBooking(id);
            const b = await getBookings(date, resource);
            setBookings(b || []);
            const res = await getSlots(date, resource);
            setSlots(res.slots || []);
        } catch (err: any) {
            setError(err?.message || String(err));
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Booking Service</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                    <ResourceSelector value={resource} onChange={setResource} />
                    <DatePicker value={date} onChange={setDate} />
                </div>
                <div className="md:col-span-2">
                    {loading && (
                        <div className="text-sm text-gray-500">Loading...</div>
                    )}
                    {error && (
                        <div className="text-sm text-red-600">{error}</div>
                    )}
                    <AvailabilityView
                        slots={slots}
                        selected={selectedTime}
                        onSelect={(t) => setSelectedTime(t)}
                    />
                    <BookingForm
                        defaultResource={resource}
                        defaultTime={selectedTime || undefined}
                        onSubmit={handleSubmit}
                    />
                    <ReservationList
                        bookings={bookings}
                        onCancel={handleCancel}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
