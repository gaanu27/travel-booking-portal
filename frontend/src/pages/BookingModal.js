import { useState } from "react";
import axios from "../api/axios";

export default function BookingModal({ travel, token, onClose }) {
    const [guests, setGuests] = useState(1);

    const handleBooking = async () => {
        await axios.post("/api/booking", { travel: travel._id, guests }, { headers: { Authorization: `Bearer ${token}` } });
        onClose();
    };

    return (
        <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Book: {travel.title}</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <label>Number of Guests</label>
                        <input type="number" min="1" className="form-control" value={guests} onChange={e => setGuests(e.target.value)} />
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleBooking}>Book Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
