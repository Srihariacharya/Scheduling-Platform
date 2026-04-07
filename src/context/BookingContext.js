import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const storedAppointments = await AsyncStorage.getItem('appointments');
        if (storedAppointments) {
          setAppointments(JSON.parse(storedAppointments));
        }
      } catch (e) {
        console.error('Failed to load appointments', e);
      } finally {
        setIsLoading(false);
      }
    };

    loadAppointments();
  }, []);

  const bookAppointment = async (provider, date, time) => {
    const newAppointment = {
      id: Date.now().toString(),
      providerId: provider.id,
      providerName: provider.name,
      providerImage: provider.image,
      category: provider.category,
      date,
      time,
      status: 'upcoming',
      bookedAt: new Date().toISOString()
    };

    const updatedAppointments = [newAppointment, ...appointments];
    setAppointments(updatedAppointments);
    await AsyncStorage.setItem('appointments', JSON.stringify(updatedAppointments));
  };

  const cancelAppointment = async (appointmentId) => {
    const updatedAppointments = appointments.filter(app => app.id !== appointmentId);
    setAppointments(updatedAppointments);
    await AsyncStorage.setItem('appointments', JSON.stringify(updatedAppointments));
  };

  return (
    <BookingContext.Provider value={{ appointments, isLoading, bookAppointment, cancelAppointment }}>
      {children}
    </BookingContext.Provider>
  );
};
