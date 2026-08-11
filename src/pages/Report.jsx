import { useState } from "react";
import axios from "axios";
import "./Report.css";

function Report() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);

  const [complaintId, setComplaintId] = useState("");
  const [category, setCategory] = useState("");
  function startVoiceInput() {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = "ta-IN";

    recognition.start();

    recognition.onresult = (event) => {

      const voiceText =
        event.results[0][0].transcript;

      setDescription(voiceText);

    };

  }

  function getCurrentLocation() {

    navigator.geolocation.getCurrentPosition(
      (position) => {

        setLocation(
          `${position.coords.latitude},
          ${position.coords.longitude}`
        );

      }
    );

  }
  function analyzeComplaint(selectedCategory) {

  const departmentMap = {
    "Road damage": "Roads Department",
    "Garbage": "Sanitation Department",
    "water leakage": "Water Department",
    "Street light": "Electricity Department",
    "Drainage": "Drainage Department"
  };

  setDepartment(departmentMap[selectedCategory] || "");
  setPriority(selectedCategory ? "High" : "");
}

  function submit() {

    const generatedId =
      "CIV-" + Math.floor(Math.random() * 1000);

    setComplaintId(generatedId);

    const departmentMap = {

      "Road damage":
        "Roads Department",

      "Garbage":
        "Sanitation Department",

      "water leakage":
        "Water Department",

      "Street light":
        "Electricity Department",

      "Drainage":
        "Drainage Department"

    };

    const selectedDepartment =
      departmentMap[category];

    setDepartment(selectedDepartment);

    setPriority("High");

    const complaint = {

      complaintId: generatedId,

      title,

      description,

      location,

      category,

      department: selectedDepartment,

      priority: "High",

      status: "Under Review"

    };

    axios.post("http://localhost:8080/complaints", complaint)
  .then((response) => {

    alert("Complaint Submitted Successfully");

    setComplaintId(response.data.complaintId);

  })
   .catch((error) => {

    console.error(error);

    alert("Failed to submit complaint");

  });

    setTitle("");
    setDescription("");
    setLocation("");
    setCategory("");
    setDepartment("");
    setPriority("");
    setImage(null);

  }
   

  return (

    <div className="report-page">

      <div className="report-card">

        <h1>Report an Issue</h1>

        <input
          type="text"
          placeholder="Issue Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => {
  const selectedCategory = e.target.value;
  setCategory(selectedCategory);
  analyzeComplaint(selectedCategory);
}}
        />

        <br /><br />

        <button onClick={startVoiceInput}>
          🎤 Speak in Tamil
        </button>

        <br /><br />

        <textarea
          placeholder="Describe the issue"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        ></textarea>

        <br /><br />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <button onClick={getCurrentLocation}>
          Use Current Location
        </button>

        <br /><br />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="">
            Select Category
          </option>

          <option value="Road damage">
            Road damage
          </option>

          <option value="Garbage">
            Garbage
          </option>

          <option value="water leakage">
            Water leakage
          </option>

          <option value="Street light">
            Street light
          </option>

          <option value="Drainage">
            Drainage
          </option>

        </select>

        <br /><br />

        
        <br />

        <button onClick={submit}>
          Submit Report
        </button>

        {complaintId && (

          <div className="success-card">

            <h3>
              Complaint Submitted Successfully
            </h3>

            <p>
              Complaint ID:
              {" "}
              {complaintId}
            </p>

            <p>
              Department:
              {" "}
              {department}
            </p>

            <p>
              Priority:
              {" "}
              {priority}
            </p>

            <p>
              Location:
              {" "}
              {location}
            </p>

            <p>
              Status:
              Under Review
            </p>

          </div>

        )}

      </div>

    </div>

  );

}

export default Report;