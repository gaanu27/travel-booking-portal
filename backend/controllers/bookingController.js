import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
    try {
        const { travel, guests } = req.body;
        if (!travel) return res.status(400).json({ message: "Travel is required" });

        const booking = await Booking.create({
            user: req.user._id,
            travel,
            guests
        });

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate("travel");
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
