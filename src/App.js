 

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { JobsProvider } from "./jobContext";
import Home from "./Pages/Home/Home";
import Domain from "./Pages/Home/Domain/Domain";
import Jobs from "./Componenets/Jobs/Jobs";

function App() {
  return (
    <JobsProvider>
      <Router>
        <div className="App">
           <div className="navbar">
            <div className="bars">
              <h3>JobBoardly</h3>
              <div className="rightsidenav">
                <p>Browse Jobs</p>
                <span>Jobs Applied: </span>
              </div>
            </div>
          </div>

           <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/domain" element={<Domain />} />
            <Route path="/jobs" element={<Jobs />} />
          
          </Routes>
        </div>
      </Router>
      {/* <Jobs /> */}
    </JobsProvider>
  );
}

export default App;
