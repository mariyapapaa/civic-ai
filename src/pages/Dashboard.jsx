import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {

  const [complaints, setComplaints] = useState([]);
  const [department, setDepartment] = useState("");

  useEffect(() => {

  async function loadComplaints() {

    try {

      const officerDepartment =
        localStorage.getItem("officerDepartment");

      setDepartment(officerDepartment);

      const response = await axios.get(
        "http://localhost:8080/complaints"
      );

      const data = response.data.filter(
        complaint =>
          complaint.department === officerDepartment
      );

      setComplaints(data);

    } catch (error) {

      console.error(error);
      alert("Failed to load complaints");

    }

  }

  loadComplaints();

}, []);

  function updateStatus(id, newStatus) {

    const complaint = JSON.parse(
      localStorage.getItem(id)
    );

    complaint.status = newStatus;

    localStorage.setItem(
      id,
      JSON.stringify(complaint)
    );

    window.location.reload();

  }

  const resolved = complaints.filter(
    c => c.status === "Resolved"
  ).length;

  const progress = complaints.filter(
    c => c.status === "In Progress"
  ).length;

  return (

    <div className="dashboard-container">

      <h1>Officer Dashboard</h1>


      <div className="stats-container">

        <div className="stat-card">
          <h2>{complaints.length}</h2>
          <p>Total Complaints</p>
        </div>

        <div className="stat-card">
          <h2>{progress}</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <h2>{resolved}</h2>
          <p>Resolved</p>
        </div>

      </div>

      {complaints.length === 0 && (
        <div className="complaint-card">
          <h3>No Complaints Found</h3>
        </div>
      )}

      {complaints.map((complaint, index) => (

        <div
          className="complaint-card"
          key={index}
        >

          <h3>{complaint.complaintId}</h3>

          <p>
            <strong>Category:</strong>{" "}
            {complaint.category}
          </p>

          <p>
            <strong>Department:</strong>{" "}
            {complaint.department}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={
                complaint.status === "Resolved"
                  ? "resolved"
                  : complaint.status === "In Progress"
                  ? "progress"
                  : "review"
              }
            >
              {complaint.status}
            </span>
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {complaint.location}
          </p>

          <select
            value={complaint.status}
            onChange={(e) =>
              updateStatus(
                complaint.complaintId,
                e.target.value
              )
            }
          >
            <option>Under Review</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

        </div>

      ))}

    </div>

  );

}

export default Dashboard;