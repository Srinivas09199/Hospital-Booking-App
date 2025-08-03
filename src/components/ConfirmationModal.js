import React from 'react';
import { CheckCircle, X, Calendar, Clock, User, Mail } from 'lucide-react';
import { formatTime, formatDate } from '../utils/helpers';
import '../styles/ConfirmationModal.css';

const ConfirmationModal = ({ appointment, onClose }) => {
  return (
    <div className="confirmation-modal-overlay">
      <div className="confirmation-modal">
        <div className="confirmation-header">
          <div className="success-icon">
            <CheckCircle size={48} />
          </div>
          <h2>Appointment Confirmed!</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="confirmation-details">
          <div className="detail-item">
            <User className="detail-icon" />
            <div>
              <label>Patient Name</label>
              <span>{appointment.patientName}</span>
            </div>
          </div>

          <div className="detail-item">
            <Mail className="detail-icon" />
            <div>
              <label>Email</label>
              <span>{appointment.email}</span>
            </div>
          </div>

          <div className="detail-item">
            <User className="detail-icon" />
            <div>
              <label>Doctor</label>
              <span>{appointment.doctorName}</span>
            </div>
          </div>

          <div className="detail-item">
            <Calendar className="detail-icon" />
            <div>
              <label>Date</label>
              <span>{formatDate(appointment.date)}</span>
            </div>
          </div>

          <div className="detail-item">
            <Clock className="detail-icon" />
            <div>
              <label>Time</label>
              <span>{formatTime(appointment.time)}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-message">
          <p>Your appointment has been successfully booked. You will receive a confirmation email shortly.</p>
        </div>

        <button onClick={onClose} className="done-btn">
          Done
        </button>
      </div>
    </div>
  );
};

export default ConfirmationModal;