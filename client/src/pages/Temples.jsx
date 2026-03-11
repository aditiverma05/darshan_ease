import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

function Temples() {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTemples = async () => {
      try {
        const { data } = await API.get("/temples");
        setTemples(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load temples. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTemples();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading temples...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (temples.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-info">
          No temples available at the moment.
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-dark text-white text-center py-5 mb-4">
        <div className="container">
          <h1 className="fw-bold">DarshanEase</h1>
          <p className="lead">
            Book your temple darshan slots easily and securely
          </p>
        </div>
      </div>

      {/* Temples Section */}
      <div className="container">
        <h2 className="mb-4 text-center">Available Temples</h2>

        <div className="row g-4">
          {temples.map((temple) => (
            <div className="col-md-4 mb-3" key={temple._id}>
              <div className="card shadow border-0 h-100 overflow-hidden">
                <img
                  src={temple.imageUrl || "https://images.unsplash.com/photo-1595844730298-b960ff86cf50?auto=format&fit=crop&q=80&w=800"}
                  className="card-img-top"
                  alt={temple.templeName}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold text-primary">
                    {temple.templeName}
                  </h5>

                  <p className="text-muted mb-1">
                    📍 {temple.location}
                  </p>

                  <p className="text-muted">
                    🕒 {temple.darshanStartTime} - {temple.darshanEndTime}
                  </p>

                  <Link
                    to={`/temple/${temple._id}`}
                    className="btn btn-outline-primary mt-auto"
                  >
                    View Available Slots
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Temples;