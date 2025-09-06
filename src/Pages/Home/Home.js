import React from 'react'
import "./Home.css";
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate(); 

    

    const navigateNext = () => {
        navigate("domain");
    }

    return (
        <div>
            <div className="herocontent">
                <h2>Find Your Dream Job with <span>AI Precision</span> </h2>
                <p>Experience the future of job search with our AI-powered matching system. Get personalized job recommendations and discover opportunities that align perfectly with your skills.</p>
                <button id="explore-more" onClick={navigateNext}>Explore Jobs</button>
            </div>

            <div className="cardsdiv">
                <div className="firstcard">
                    <h4>AI-Powered Matching</h4>
                    <p>Our advanced AI analyzes your skills and preference to find  the perfect job matches.</p>
                </div>
                <div className="firstcard">
                    <h4>AI-Powered Matching</h4>
                    <p>Our advanced AI analyzes your skills and preference to find  the perfect job matches.</p>
                </div>
                <div className="firstcard">
                    <h4>AI-Powered Matching</h4>
                    <p>Our advanced AI analyzes your skills and preference to find  the perfect job matches.</p>
                </div>
            </div>
        </div>
    )
}

export default Home;
