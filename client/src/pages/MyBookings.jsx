import { useEffect, useState } from "react";
import API from "../api/axios";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get("/bookings/my");
      setBookings(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    try {
      await API.delete(`/bookings/${bookingId}`);
      alert("Booking cancelled");

      // Refresh list
      fetchBookings();

    } catch (error) {
      console.error(error);
      alert("Cancellation failed");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading bookings...</p>;

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold text-primary border-bottom pb-3">My Scheduled Darshans</h2>

      {bookings.length === 0 && (
        <div className="alert alert-info shadow-sm">
          <i className="bi bi-info-circle me-2"></i> You have no active bookings right now.
        </div>
      )}

      <div className="row g-4">
        {bookings.map((booking) => (
          <div className="col-md-6" key={booking._id}>
            <div className="card shadow-sm border-0 h-100 rounded-4 overflow-hidden">
              <div className="card-header bg-primary text-white py-3 border-0">
                <h5 className="fw-bold mb-0">
                  {booking.slotId?.templeId?.templeName || "Unknown Temple"}
                </h5>
              </div>
              <div className="card-body p-4 bg-light">
                <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                  <span className="text-secondary fw-semibold">
                    📅 {new Date(booking.slotId?.date).toDateString()}
                  </span>
                  <span className="badge bg-success rounded-pill px-3 py-2">Confirmed</span>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-dark fs-5">
                    ⌚ {booking.slotId?.startTime} - {booking.slotId?.endTime}
                  </span>
                  <span className="fw-bold fs-4 text-primary">
                    ₹{booking.totalAmount}
                  </span>
                </div>

                <p className="text-muted small mb-4">
                  Seats Reserved: <span className="fw-bold text-dark">{booking.numberOfSeats}</span>
                </p>

                <button
                  className="btn btn-outline-danger w-100 rounded-pill fw-bold"
                  onClick={() => cancelBooking(booking._id)}
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;