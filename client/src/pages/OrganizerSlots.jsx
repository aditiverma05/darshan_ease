import { useEffect, useState } from "react";
import API from "../api/axios";

function OrganizerSlots() {
  const [slots, setSlots] = useState([]);
  const [temples, setTemples] = useState([]);
  const [form, setForm] = useState({
    templeId: "",
    date: "",
    startTime: "",
    endTime: "",
    availableSeats: "",
    price: ""
  });

  // Fetch organizer's temples
  const fetchTemples = async () => {
    try {
      const { data } = await API.get("/temples/my");
      setTemples(data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch slots by selected temple
  const fetchSlots = async (templeId) => {
    if (!templeId) return;

    try {
      const { data } = await API.get(`/slots/${templeId}`);
      setSlots(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTemples();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "templeId") {
      fetchSlots(e.target.value);
    }
  };

  const createSlot = async (e) => {
    e.preventDefault();

    try {
      await API.post("/slots", form);
      alert("Slot created successfully");
      fetchSlots(form.templeId);
    } catch (error) {
      console.error(error);
      alert("Failed to create slot");
    }
  };

  const deleteSlot = async (id) => {
    try {
      await API.delete(`/slots/${id}`);
      alert("Slot deleted");
      fetchSlots(form.templeId);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Manage Slots</h2>

      <form onSubmit={createSlot} className="row g-2 mb-4">

        <div className="col-md-2">
          <select
            name="templeId"
            className="form-control"
            onChange={handleChange}
            required
          >
            <option value="">Select Temple</option>
            {temples.map((t) => (
              <option key={t._id} value={t._id}>
                {t.templeName}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <input type="date" name="date" className="form-control" onChange={handleChange} required />
        </div>

        <div className="col-md-2">
          <input type="time" name="startTime" className="form-control" onChange={handleChange} required />
        </div>

        <div className="col-md-2">
          <input type="time" name="endTime" className="form-control" onChange={handleChange} required />
        </div>

        <div className="col-md-1">
          <input type="number" name="availableSeats" placeholder="Seats" className="form-control" onChange={handleChange} required />
        </div>

        <div className="col-md-1">
          <input type="number" name="price" placeholder="Price" className="form-control" onChange={handleChange} required />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100">
            Add Slot
          </button>
        </div>
      </form>

      <div className="row g-4 mt-4">
        {slots.map((slot) => (
          <div key={slot._id} className="col-md-6 col-lg-4">
            <div className="card shadow-sm border-0 h-100 rounded-4 overflow-hidden">
              <div className="card-header bg-primary text-white py-3 border-0 d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0 text-truncate"><i className="bi bi-clock-history me-2"></i> {slot.startTime} - {slot.endTime}</h6>
              </div>

              <div className="card-body p-4 bg-light">
                <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                  <span className="text-secondary fw-semibold">
                    📅 {new Date(slot.date).toDateString()}
                  </span>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="text-center">
                    <p className="text-muted small mb-0">Total Seats</p>
                    <span className="fw-bold fs-5 text-dark">{slot.availableSeats}</span>
                  </div>
                  <div className="text-center border-start ps-3">
                    <p className="text-muted small mb-0">Price</p>
                    <span className="fw-bold fs-5 text-primary">₹{slot.price}</span>
                  </div>
                </div>

                <button
                  className="btn btn-outline-danger w-100 rounded-pill fw-bold mt-2"
                  onClick={() => deleteSlot(slot._id)}
                >
                  <i className="bi bi-trash"></i> Delete Slot
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div >
  );
}

export default OrganizerSlots;