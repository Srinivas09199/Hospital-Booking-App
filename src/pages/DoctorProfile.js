import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Star, Calendar, Clock, Award, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BookingForm from '../components/BookingForm';
import ConfirmationModal from '../components/ConfirmationModal';
import { formatTime } from '../utils/helpers';
import '../styles/DoctorProfile.css';
import { IoLocationOutline } from "react-icons/io5";

const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useApp();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  const doctor = doctors.find(d => d.id === parseInt(id));

  if (!doctor) {
    return <Navigate to="/" replace />;
  }

  const handleBookingSuccess = (appointmentData) => {
    setShowBookingForm(false);
    setConfirmedAppointment(appointmentData);
    setShowConfirmation(true);
  };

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
    <div className="doctor-profile">
      <div className="container">
        <div className="profile-header">
          <div className="doctor-image-section">
            <img 
              src={doctor.image} 
              alt={doctor.name}
              className="profile-image"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/300x400?text=Doctor+Image`;
              }}
            />
            <div className={`profile-status ${getStatusClass(doctor.status)}`}>
              <Clock size={16} />
              {doctor.status}
            </div>
          </div>

          <div className="doctor-details">
            <h1>{doctor.name}</h1>
            <p className="specialization">{doctor.specialization}</p>
            
            <div className="doctor-stats">
              <div className="stat">
                <Star className="stat-icon" fill="currentColor" />
                <span>{doctor.rating} Rating</span>
              </div>
              <div className="stat">
                <Award className="stat-icon" />
                <span>{doctor.experience}</span>
              </div>
            </div>

            <div className='doctor-stats'>  
              <div className="education">
                <BookOpen className="education-icon" />
                <span>{doctor.education}</span>
              </div>
              <div className="location">
                <IoLocationOutline />
                <span>{doctor.location}</span>
              </div>
            </div>

            {doctor.status === 'Available Today' && (
              <button 
                onClick={() => setShowBookingForm(true)}
                className="book-appointment-btn"
              >
                <Calendar size={20} />
                Book Appointment
              </button>
            )}
          </div>
        </div>

        <div className="profile-content">
          <div className="about-section">
            <h2>About Dr. {doctor.name.split(' ')[1]}</h2>
            <p>{doctor.about}</p>
            <p>Consulation Fee: {doctor.consultationfee}</p>
          </div>

          <div className="availability-section">
            <h2>Availability Schedule</h2>
            <div className="availability-grid">
              {doctor.availability.map(day => (
                <div key={day.day} className="day-schedule">
                  <h3>{day.day}</h3>
                  {day.slots.length > 0 ? (
                    <div className="time-slots-display">
                      {day.slots.map(slot => (
                        <span key={slot} className="time-slot-display">
                          {formatTime(slot)}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="no-availability">Not Available</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showBookingForm && (
        <BookingForm 
          doctor={doctor}
          onClose={() => setShowBookingForm(false)}
          onSuccess={handleBookingSuccess}
        />
      )}

      {showConfirmation && confirmedAppointment && (
        <ConfirmationModal 
          appointment={confirmedAppointment}
          onClose={() => setShowConfirmation(false)}
        />
      )}
    </div>
  );
};

export default DoctorProfile;