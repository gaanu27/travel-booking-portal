import { useState, useEffect, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function Home() {
    const { user, token } = useContext(AuthContext);
    const [travels, setTravels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("createdAt");

    const fetchTravels = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await axios.get("/travel", {
                params: { page, search, sort },
                headers: { Authorization: `Bearer ${token}` },
            });
            setTravels(res.data.travels);
            setTotalPages(Math.ceil(res.data.total / res.data.limit));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load travels");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTravels();
    }, [fetchTravels]);


    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between mb-3">
                <input
                    type="text"
                    className="form-control w-50"
                    placeholder="Search travels..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select className="form-select w-25" value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="createdAt">Newest</option>
                    <option value="price">Price</option>
                    <option value="-price">Price Desc</option>
                </select>
            </div>

            {loading && <p>Loading travels...</p>}
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row">
                {travels.map((t) => (
                    <div key={t._id} className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <img src={t.image || "https://source.unsplash.com/600x400/?travel"} className="card-img-top" alt={t.title} />
                            <div className="card-body">
                                <h5 className="card-title">{t.title}</h5>
                                <p className="card-text">{t.description}</p>
                                <p className="card-text"><b>Price:</b> ₹{t.price}</p>
                                {user?.role === "admin" && (
                                    <div className="d-flex justify-content-between">
                                        <button className="btn btn-warning btn-sm">Edit</button>
                                        <button className="btn btn-danger btn-sm">Delete</button>
                                    </div>
                                )}
                                <button className="btn btn-primary w-100 mt-2">Book Now</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-center mt-4">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        className={`btn btn-sm mx-1 ${page === i + 1 ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => setPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Home;
