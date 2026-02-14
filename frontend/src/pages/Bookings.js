import { useEffect, useState, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Bookings() {
    const { token } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await axios.get("/api/booking", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setBookings(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [token]); // token is the only dependency

    if (loading) return <p className="text-center mt-5">Loading bookings...</p>;

    return (
        <div className="container mt-5">
            <h2>My Bookings</h2>
            {bookings.length === 0 && <p>No bookings yet.</p>}
            <ul className="list-group">
                {bookings.map(b => (
                    <li key={b._id} className="list-group-item">
                        {b.travel.title} - ₹{b.travel.price}
                    </li>
                ))}
            </ul>
        </div>
    );
}
