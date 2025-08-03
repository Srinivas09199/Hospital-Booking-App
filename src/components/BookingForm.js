import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateForm, formatTime } from '../utils/helpers';
import '../styles/BookingForm.css';

const BookingForm = ({ doctor, onClose, onSuccess }) => {
  const { addAppointment } = useApp();
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    date: '',
    time: ''
  });
  const [errors, setErrors] = useState({});
  const [selectedDay, setSelectedDay] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    const dayName = new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' });
    
    setFormData(prev => ({ ...prev, date: selectedDate, time: '' }));
    setSelectedDay(dayName);
    
    if (errors.date) {
      setErrors(prev => ({ ...prev, date: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm(formData);
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const appointmentData = {
      ...formData,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      status: 'Confirmed'
    };

    addAppointment(appointmentData);
    onSuccess(appointmentData);
  };

  const getAvailableSlots = () => {
    if (!selectedDay) return [];
    const dayAvailability = doctor.availability.find(day => day.day === selectedDay);
    return dayAvailability ? dayAvailability.slots : [];
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30); // 30 days from today
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="booking-form-overlay">
      <div className="booking-form-container">
        <div className="booking-form-header">
          <h2>Book Appointment</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="doctor-summary">
          <img 
            src={doctor.image} 
            alt={doctor.name}
            className="doctor-summary-image"
            onError={(e) => {
              e.target.src = `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=face`;
            }}
          />
          <div>
            <h3>{doctor.name}</h3>
            <p>{doctor.specialization}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="patientName">
              <User size={18} />
              Patient Name *
            </label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className={errors.patientName ? 'error' : ''}
              placeholder="Enter patient name"
            />
            {errors.patientName && <span className="error-message">{errors.patientName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <Mail size={18} />
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter email address"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="date">
              <Calendar size={18} />
              Preferred Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleDateChange}
              min={getMinDate()}
              max={getMaxDate()}
              className={errors.date ? 'error' : ''}
            />
            {errors.date && <span className="error-message">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="time">
              <Clock size={18} />
              Available Time Slots *
            </label>
            {selectedDay ? (
              <div className="time-slots">
                {getAvailableSlots().length > 0 ? (
                  getAvailableSlots().map(slot => (
                    <label key={slot} className="time-slot">
                      <input
                        type="radio"
                        name="time"
                        value={slot}
                        checked={formData.time === slot}
                        onChange={handleChange}
                      />
                      <span>{formatTime(slot)}</span>
                    </label>
                  ))
                ) : (
                  <p className="no-slots">No available slots for this day</p>
                )}
              </div>
            ) : (
              <p className="select-date-first">Please select a date first</p>
            )}
            {errors.time && <span className="error-message">{errors.time}</span>}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={getAvailableSlots().length === 0 && selectedDay}
            >
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;