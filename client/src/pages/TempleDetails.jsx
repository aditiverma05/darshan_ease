import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function TempleDetails() {
  const { id } = useParams();

  // ALL hooks must be here — before ANY return
  const [slots, setSlots] = useState([]);
  const [temple, setTemple] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seatSelection, setSeatSelection] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [slotsRes, templeRes] = await Promise.all([
          API.get(`/slots/${id}`),
          API.get(`/temples/${id}`)
        ]);
        setSlots(slotsRes.data);
        setTemple(templeRes.data);
      } catch (error) {
        console.error(error);
        alert("Failed to load temple data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const bookSlot = async (slotId) => {
    const seats = Number(seatSelection[slotId]);

    if (!seats || seats <= 0) {
      alert("Enter valid number of seats");
      return;
    }

    try {
      await API.post("/bookings", {
        slotId,
        numberOfSeats: seats
      });

      alert("Booking successful");

      const { data } = await API.get(`/slots/${id}`);
      setSlots(data);

      setSeatSelection((prev) => ({
        ...prev,
        [slotId]: ""
      }));

    } catch (error) {
      console.error(error);
      alert("Booking failed.");
    }
  };

  if (loading) {
    return <p className="text-center mt-5">Loading slots...</p>;
  }

  return (
    <div>
      {/* Hero Section */}
      {temple && (
        <div
          className="position-relative mb-5"
          style={{
            height: "350px",
            backgroundImage: `url(${temple.imageUrl || "https://images.unsplash.com/photo-1595844730298-b960ff86cf50?auto=format&fit=crop&q=80&w=800"})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center"
          }}
        >
          {/* Dark Overlay */}
          <div className="position-absolute w-100 h-100" style={{ backgroundColor: "rgba(0,0,0,0.5)", top: 0, left: 0 }}></div>

          <div className="position-relative text-white text-center pb-4 z-1">
            <h1 className="fw-bold display-4 text-shadow">{temple.templeName}</h1>
            <p className="fs-5 mb-0"><i className="bi bi-geo-alt-fill text-danger"></i> {temple.location}</p>
            <p className="fs-6 mt-1 opacity-75">⌚ Darshan: {temple.darshanStartTime} - {temple.darshanEndTime}</p>
          </div>
        </div>
      )}

      <div className="container mt-4">
        <h2 className="mb-4 border-bottom pb-2 text-primary"><i className="bi bi-calendar-check mt-1"></i> Available Darshan Slots</h2>

        <div className="row">
          {slots.length === 0 && <p>No slots available</p>}

          {slots.map((slot) => (
            <div className="col-md-4 mb-4" key={slot._id}>
              <div className="card shadow-sm">
                <div className="card-body">

                  <h5 className="card-title">
                    {new Date(slot.date).toDateString()}
                  </h5>

                  <p>{slot.startTime} - {slot.endTime}</p>
                  <p>Available Seats: {slot.availableSeats}</p>
                  <p>Price: ₹{slot.price}</p>

                  {slot.availableSeats > 0 ? (
                    <>
                      <input
                        type="number"
                        min="1"
                        max={slot.availableSeats}
                        className="form-control mb-2"
                        placeholder="Number of Seats"
                        value={seatSelection[slot._id] || ""}
                        onChange={(e) =>
                          setSeatSelection((prev) => ({
                            ...prev,
                            [slot._id]: e.target.value
                          }))
                        }
                      />

                      <button
                        className="btn btn-success w-100"
                        onClick={() => bookSlot(slot._id)}
                      >
                        Book Now
                      </button>
                    </>
                  ) : (
                    <span className="badge bg-danger">Sold Out</span>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TempleDetails;