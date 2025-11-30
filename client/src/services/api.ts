export async function getSlots(date: string, resource: string) {
    const res = await fetch(`/api/slots?date=${encodeURIComponent(date)}&resource=${encodeURIComponent(resource)}`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function createBooking(payload: { resource: string; date: string; time: string; name: string; email: string }) {
    const res = await fetch(`/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || res.statusText);
    }
    return res.json();
}

export async function getBookings(date: string, resource: string) {
    const res = await fetch(`/api/bookings/${encodeURIComponent(date)}/${encodeURIComponent(resource)}`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function cancelBooking(id: string) {
    const res = await fetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}
