import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import '../styles/DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Available Today':
        return 'status-available';
      case 'Fully Booked':
        return 'status-booked';
      case 'On Leave':
        return 'status-leave';
      default:
        return 'status-default';
    }
  };

  return (
    <div className="doctor-card">
      <div className="doctor-image-container">
        <img 
          src={doctor.image} 
          alt={doctor.name}
          className="doctor-image"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x400?text=Doctor+Image`;
          }}
        />
        <div className={`status-badge ${getStatusClass(doctor.status)}`}>
          <Clock size={14} />
          {doctor.status}
        </div>
      </div>
      
      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-specialization">{doctor.specialization}</p>
        <div className="doctor-rating">
          <Star className="star-icon" fill="currentColor" />
          <span>{doctor.rating}</span>
          <span className="experience">• {doctor.experience} experience</span>
        </div>
        
        <Link 
          to={`/doctor/${doctor.id}`}
          className="view-profile-btn"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;