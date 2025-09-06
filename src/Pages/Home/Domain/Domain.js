
import "./Domain.css";
import React, { useContext } from "react";
import { JobsContext } from "../../../jobContext";

import { useNavigate } from 'react-router-dom';

const Domain = () => {
    const { jobs, setSelectedJob } = useContext(JobsContext);
    const navigate = useNavigate(); 

    const navigateJobs = () => {
        navigate("/jobs");

    }
    return (
        <div>
            <h1>Discover Your Next Opportunity</h1>
            <p>{jobs.length} curated job opportunities waiting for you</p>

            <div className="abovetags">
                <div>AI Matched</div>
                <div>Quick Apply</div>
                <div>Top Companies</div>
            </div>

            <div className="cardsdomain" onClick={() => navigateJobs()}>
                {jobs.map((job) => (
                    <div
                        key={job.id}
                        className="job-card"
                        onClick={() => setSelectedJob(job)}
                    >
                        <h2>{job.title}</h2>
                        <h3>{job.company}</h3>
                        <p>
                            <strong>Location:</strong> {job.location}
                        </p>
                        <p>{job.description}</p>
                        <span className="score">AI Match: {job.ai_match_score}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Domain;
