import { useEffect, useState, useContext, useCallback } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import BookingModal from "./BookingModal";

export default function Home() {
    const { user, token } = useContext(AuthContext);
    const [travels, setTravels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedTravel, setSelectedTravel] = useState(null);

    const fetchTravels = useCallback(async () => {
        setLoading(true);
        try {
            const res = await axios.get(
                `/api/travel?search=${search}&sort=${sort}&page=${page}`
            );
            setTravels(res.data.travels);
            setTotalPages(Math.ceil(res.data.total / res.data.limit));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch travels");
        } finally {
            setLoading(false);
        }
    }, [search, sort, page]);

    useEffect(() => {
        fetchTravels();
    }, [fetchTravels]);

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center fw-bold">Available Packages</h2>

            {/* Search & Sort */}
            <div className="d-flex mb-4">
                <input
                    className="form-control me-2 shadow-sm"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select
                    className="form-select me-2 shadow-sm"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="">Sort</option>
                    <option value="price">Price Low-High</option>
                    <option value="-price">Price High-Low</option>
                    <option value="-rating">Top Rated</option>
                </select>
                <button
                    className="btn btn-primary shadow-sm"
                    onClick={fetchTravels}
                >
                    Search
                </button>
            </div>

            {/* Loading & Error */}
            {loading && (
                <div className="alert alert-info text-center">
                    Loading travels...
                </div>
            )}
            {error && (
                <div className="alert alert-danger text-center">
                    {error}
                </div>
            )}

            {/* Travel Cards */}
            <div className="row">
                {travels.map((t) => (
                    <div key={t._id} className="col-md-4 mb-4">
                        <div className="card h-100 shadow-lg border-0 rounded-4">

                            {/* Image */}
                            <img
                                src={
                                    t.title.toLowerCase().includes("mysore")
                                        ? "https://images.pexels.com/photos/3581364/pexels-photo-3581364.jpeg?auto=compress&cs=tinysrgb&w=600"


                                        : t.title.toLowerCase().includes("goa")
                                            ? "https://images.pexels.com/photos/1450350/pexels-photo-1450350.jpeg?auto=compress&cs=tinysrgb&w=600"
                                            : t.title.toLowerCase().includes("bangalore")
                                                ? "https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                : t.title.toLowerCase().includes("dubai")
                                                    ? "https://images.pexels.com/photos/823696/pexels-photo-823696.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                    : t.title.toLowerCase().includes("maldives")
                                                        ? "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                        : "https://via.placeholder.com/600x400?text=Travel+Image"
                                }
                                className="card-img-top"
                                alt={t.title}
                                style={{ height: "200px", objectFit: "cover" }}
                            />

                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title fw-bold">{t.title}</h5>
                                <p className="text-muted">{t.description}</p>

                                <div className="mt-auto">
                                    <p className="fw-bold fs-5 text-primary">
                                        ₹{t.price}
                                    </p>
                                    <p className="mb-3">
                                        ⭐ {t.rating || "N/A"}
                                    </p>

                                    <button
                                        className="btn btn-primary w-100"
                                        onClick={() => {
                                            if (!user) {
                                                alert("Please login to book");
                                                return;
                                            }
                                            setSelectedTravel(t);
                                        }}
                                    >
                                        Book Now
                                    </button>

                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-center my-4">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i}
                        className={`btn btn-outline-primary mx-1 ${page === i + 1 ? "active" : ""
                            }`}
                        onClick={() => setPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {/* Booking Modal */}
            {selectedTravel && (
                <BookingModal
                    travel={selectedTravel}
                    token={token}
                    onClose={() => setSelectedTravel(null)}
                />
            )}
        </div>
    );
}
