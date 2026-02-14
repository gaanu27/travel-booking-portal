import { useState, useEffect, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function AdminPanel() {
    const { token } = useContext(AuthContext);
    const [travels, setTravels] = useState([]);
    const [form, setForm] = useState({ title: "", description: "", price: "", image: "" });

    const fetchTravels = async () => {
        const res = await axios.get("/api/travel");
        setTravels(res.data.travels);
    };

    useEffect(() => { fetchTravels(); }, []);

    const handleAdd = async () => {
        await axios.post("/api/travel", form, { headers: { Authorization: `Bearer ${token}` } });
        setForm({ title: "", description: "", price: "", image: "" });
        fetchTravels();
    };

    const handleDelete = async (id) => {
        await axios.delete(`/api/travel/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        fetchTravels();
    };

    return (
        <div className="container mt-5">
            <h2>Admin Panel - Manage Travels</h2>

            <div className="card p-3 mb-4">
                <h5>Add Travel</h5>
                <input className="form-control mb-2" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                <input className="form-control mb-2" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                <input className="form-control mb-2" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                <input className="form-control mb-2" placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
                <button className="btn btn-success" onClick={handleAdd}>Add Travel</button>
            </div>

            <div className="row">
                {travels.map(t => (
                    <div key={t._id} className="col-md-4 mb-3">
                        <div className="card h-100">
                            <img src={t.image} className="card-img-top" alt={t.title} />
                            <div className="card-body">
                                <h5 className="card-title">{t.title}</h5>
                                <p>{t.description}</p>
                                <p>₹{t.price}</p>
                                <button className="btn btn-danger" onClick={() => handleDelete(t._id)}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
