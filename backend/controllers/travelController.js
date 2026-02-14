import Travel from "../models/Travel.js";

// GET Travels with pagination, search, sort
export const getTravels = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "", sort = "" } = req.query;
        const query = search ? { title: { $regex: search, $options: "i" } } : {};

        let travelsQuery = Travel.find(query);
        if (sort) travelsQuery = travelsQuery.sort(sort);

        const total = await Travel.countDocuments(query);
        const travels = await travelsQuery.skip((page - 1) * limit).limit(Number(limit));

        res.json({ travels, total, limit: Number(limit) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// CREATE Travel
export const addTravel = async (req, res) => {
    try {
        const travel = await Travel.create(req.body);
        res.status(201).json(travel);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE Travel
export const updateTravel = async (req, res) => {
    try {
        const travel = await Travel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(travel);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// DELETE Travel
export const deleteTravel = async (req, res) => {
    try {
        await Travel.findByIdAndDelete(req.params.id);
        res.json({ message: "Travel deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
