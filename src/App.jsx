// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your page components
import LandingPage from './pages/user/Landingpage';
import ListingPage from './pages/user/listing';
import OrderPage from './pages/user/order';

// Import the main CSS file if it's not handled elsewhere (like index.js/main.jsx)
import './App.css'; 

function App() {
  return (
    // 1. BrowserRouter wraps the entire application to enable routing.
    <Router>
      <div className="App">
        {/*
          NOTE: The Navbar is included in the LandingPage, but for a real-world app
          with a persistent header, you would place the Navbar component *here*,
          outside of the <Routes>, so it appears on every page.
        */}
        
        {/* 2. Routes is a container for all individual Route components. */}
        <Routes>
          
          {/* Landing Page (Home Route) */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Car Listing Page */}
          <Route path="/listing" element={<ListingPage />} />
          
          {/* Order Page (You might pass a car ID as a parameter here later) */}
          <Route path="/order" element={<OrderPage />} />
          
          {/* Optional: A Catch-all Route for 404 Not Found 
            You would need to create a simple NotFound component.
          */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}

        </Routes>
      </div>
    </Router>
  );
}

export default App;