import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    travel: { type: mongoose.Schema.Types.ObjectId, ref: "Travel", required: true },
    guests: { type: Number, default: 1 },
    date: { type: Date, default: Date.now }
});

const Booking = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
export default Booking;
