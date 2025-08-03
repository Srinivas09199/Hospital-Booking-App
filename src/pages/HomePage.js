import React from 'react';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import DoctorCard from '../components/DoctorCard';

const HomePage = () => {
  const { filteredDoctors } = useApp();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container">
          <h1>Find & Book Appointments with Top Doctors</h1>
          <p>Book appointments with qualified doctors in your area</p>
          <SearchBar />
        </div>
      </div>

      <div className="doctors-section">
        <div className="container">
          <h2>Available Doctors</h2>
          {filteredDoctors.length > 0 ? (
            <div className="doctors-grid">
              {filteredDoctors.map(doctor => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No doctors found matching your search criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;