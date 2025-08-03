import React, { createContext, useContext, useState, useReducer } from 'react';
import { doctorsData, appointmentsData } from '../data/mockData';

const AppContext = createContext();

const appointmentReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_APPOINTMENT':
      return [...state, { ...action.payload, id: Date.now() }];
    case 'GET_APPOINTMENTS':
      return state;
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [doctors] = useState(doctorsData);
  const [appointments, dispatchAppointments] = useReducer(appointmentReducer, appointmentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  const addAppointment = (appointmentData) => {
    dispatchAppointments({ type: 'ADD_APPOINTMENT', payload: appointmentData });
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === '' || 
                                 doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  const specializations = [...new Set(doctors.map(doctor => doctor.specialization))];

  const value = {
    doctors,
    appointments,
    searchTerm,
    setSearchTerm,
    selectedSpecialization,
    setSelectedSpecialization,
    filteredDoctors,
    specializations,
    addAppointment
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};