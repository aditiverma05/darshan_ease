import { useEffect, useState } from "react";
import API from "../api/axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          API.get("/admin/stats"),
          API.get("/admin/analytics")
        ]);

        setStats(statsRes.data);
        setAnalytics(analyticsRes.data);
      } catch (error) {
        console.error("Admin dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (!stats) {
    return <p className="text-center mt-4">Failed to load dashboard.</p>;
  }

  const chartData = {
    labels: analytics.map(
      (a) => `${a._id.month}/${a._id.year}`
    ),
    datasets: [
      {
        label: "Monthly Bookings",
        data: analytics.map((a) => a.totalBookings),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-3">
        <h2 className="fw-bold text-primary mb-0">Admin Dashboard</h2>
        <span className="badge bg-danger fs-6 px-3 py-2 rounded-pill shadow-sm"><i className="bi bi-shield-lock-fill me-2"></i>System Admin</span>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        {[
          { title: "Total Users", value: stats.totalUsers, icon: "bi-person-badge", color: "text-primary", bg: "bg-primary" },
          { title: "Total Temples", value: stats.totalTemples, icon: "bi-bank", color: "text-success", bg: "bg-success" },
          { title: "Total Slots", value: stats.totalSlots, icon: "bi-calendar2-check", color: "text-info", bg: "bg-info" },
          { title: "Total Bookings", value: stats.totalBookings, icon: "bi-journal-check", color: "text-warning", bg: "bg-warning" },
          { title: "Total Revenue", value: `₹${stats.totalRevenue}`, icon: "bi-wallet2", color: "text-danger", bg: "bg-danger" }
        ].map((item, index) => (
          <div className="col" key={index} style={{ minWidth: "200px" }}>
            <div className="card shadow-sm border-0 h-100 rounded-4 overflow-hidden position-relative">
              <div className={`position-absolute top-0 start-0 w-100 p-1 ${item.bg}`} style={{ opacity: 0.1, height: "100%" }}></div>
              <div className="card-body p-4 d-flex flex-column align-items-center justify-content-center z-1 text-center">
                <div className={`rounded-circle p-3 mb-3 bg-light shadow-sm d-flex align-items-center justify-content-center`} style={{ width: "55px", height: "55px" }}>
                  <i className={`bi ${item.icon} fs-4 ${item.color}`}></i>
                </div>
                <h6 className="text-secondary fw-bold text-uppercase tracking-wide mb-2" style={{ letterSpacing: "1px", fontSize: "0.75rem" }}>{item.title}</h6>
                <h3 className={`fw-bolder mb-0 ${item.color}`}>
                  {item.value}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mb-3 text-end">
        <button
          className="btn btn-success"
          onClick={() =>
            window.open("http://localhost:8000/api/admin/export", "_blank")
          }
        >
          Download CSV Report
        </button>
      </div>
      {/* Chart Section */}
      {analytics.length > 0 && (
        <div className="card shadow mt-4">
          <div className="card-body">
            <h5 className="mb-3">Monthly Booking Analytics</h5>
            <Bar data={chartData} />
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;