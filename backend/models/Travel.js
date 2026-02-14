import mongoose from "mongoose";

const travelSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    price: Number,
    location: String,
    image: String,
    rating: Number
});

const Travel = mongoose.models.Travel || mongoose.model("Travel", travelSchema);
export default Travel;
