import { useState } from "react";
import "./Track.css";

function Track() {

  const [complaintId, setComplaintId] = useState("");
  const [searched, setSearched] = useState(false);
  const [complaint, setComplaint] = useState(null);

  function handleSearch() {
    const foundComplaint = JSON.parse(
      localStorage.getItem(complaintId)
    );

    setComplaint(foundComplaint);
    setSearched(true);
  }

  return (
    <div className="track-container">

      <div className="track-card">

        {/* HEADER */}
        <div className="track-header">
          <h1>🔍 Track Complaint</h1>
          <p>
            Enter your complaint ID to check the latest status
            and track resolution progress in real-time.
          </p>
        </div>

        {/* INPUT */}
        <input
          type="text"
          placeholder="Enter Complaint ID (e.g. CIV-1234)"
          value={complaintId}
          onChange={(e) =>
            setComplaintId(e.target.value)
          }
        />

        <button onClick={handleSearch}>
          Search Complaint
        </button>

        {/* RESULT FOUND */}
        {searched && complaint && (

          <div className="result-card">

            <h2>✅ Complaint Found</h2>

            <div className="result-item">
              <span>ID</span>
              <p>{complaint.complaintId}</p>
            </div>

            <div className="result-item">
              <span>Status</span>
              <p>{complaint.status}</p>
            </div>

            <div className="result-item">
              <span>Department</span>
              <p>{complaint.department}</p>
            </div>

            <div className="result-item">
              <span>Category</span>
              <p>{complaint.category}</p>
            </div>

            <div className="result-item">
              <span>Location</span>
              <p>{complaint.location}</p>
            </div>

          </div>

        )}

        {/* NOT FOUND */}
        {searched && !complaint && (

          <div className="not-found">
            ❌ No complaint found with this ID.
          </div>

        )}

        {/* DEFAULT INFO */}
        {!searched && (
          <div className="info-box">
            💡 Tip: Your complaint ID is generated when you submit a report.
          </div>
        )}

      </div>

    </div>
  );
}

export default Track;