
import "./Jobs.css";
import React, { useContext, useState } from "react";
import { JobsContext } from "../../jobContext";
import { useNavigate } from 'react-router-dom';
const Jobs = () => {
    const { selectedJob } = useContext(JobsContext);
    const [applied, setApplied] = useState(false);
    const navigate = useNavigate();
    if (!selectedJob) {
        return <p style={{ padding: "20px" }}>No job selected</p>;
    }

    const goBack = () => {
        navigate("/domain")

    }

    const handleApply = () => {
        setApplied(true);
        alert(`You applied for ${selectedJob.title}`);
    };

    return (
        <div className="job-details">
            <h2>{selectedJob.title}</h2>
            <h3>{selectedJob.company}</h3>
            <p>
                <strong>Location:</strong> {selectedJob.location}
            </p>
            <p>{selectedJob.description}</p>
            <span className="score">AI Match: {selectedJob.ai_match_score}%</span>

            <div className="buttoncontainer">
                <button
                    className={applied ? "applied" : "apply"}
                    onClick={handleApply}
                    disabled={applied}
                >
                    {applied ? "Applied" : "Apply"}
                </button>
                <button onClick={() => goBack()}>Back to Jobs</button>
            </div>
        </div>
    );
};

export default Jobs;







