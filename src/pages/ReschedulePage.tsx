import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Check } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

const ReschedulePage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Mock current appointment data
  const currentAppointment = {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    doctorSpecialty: 'Cardiology',
    doctorImage: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
    currentDate: '2024-01-25',
    currentTime: '14:30',
    fee: 500000,
    location: 'Jakarta Selatan'
  };

  const availableDates = [
    { date: '2024-01-26', availableSlots: ['09:00', '10:30', '14:00', '15:30'] },
    { date: '2024-01-27', availableSlots: ['08:30', '11:00', '13:30', '16:00'] },
    { date: '2024-01-29', availableSlots: ['09:30', '11:30', '14:30', '16:30'] },
    { date: '2024-01-30', availableSlots: ['08:00', '10:00', '15:00', '17:00'] },
    { date: '2024-02-01', availableSlots: ['09:00', '13:00', '14:30', '16:00'] },
    { date: '2024-02-02', availableSlots: ['08:30', '10:30', '13:30', '15:30'] },
  ];

  const selectedDateSlots = availableDates.find(d => d.date === selectedDate)?.availableSlots || [];

  const handleReschedule = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }
    setShowConfirmation(true);
  };

  const confirmReschedule = () => {
    // Handle the rescheduling logic here
    console.log('Rescheduling appointment:', {
      id,
      newDate: selectedDate,
      newTime: selectedTime,
      reason
    });
    
    // Redirect to appointment details or appointments list
    navigate('/appointments');
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Confirm Reschedule</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to reschedule your appointment with {currentAppointment.doctorName}?
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Current Appointment</h3>
                  <p className="text-gray-600">
                    {new Date(currentAppointment.currentDate).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="text-gray-600">{currentAppointment.currentTime}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">New Appointment</h3>
                  <p className="text-blue-600 font-medium">
                    {new Date(selectedDate).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="text-blue-600 font-medium">{selectedTime}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 justify-center">
              <button
                onClick={() => setShowConfirmation(false)}
                className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                Go Back
              </button>
              <button
                onClick={confirmReschedule}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate('/appointments')}
            className="mr-4 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reschedule Appointment</h1>
            <p className="text-gray-600 mt-2">
              Change your appointment time with {currentAppointment.doctorName}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Current Appointment Info */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Appointment</h2>
              <div className="flex items-start space-x-4">
                <img
                  src={currentAppointment.doctorImage}
                  alt={currentAppointment.doctorName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{currentAppointment.doctorName}</h3>
                  <p className="text-blue-600 font-medium mb-2">{currentAppointment.doctorSpecialty}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(currentAppointment.currentDate).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {currentAppointment.currentTime}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Date Selection */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Select New Date</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableDates.map((dateOption) => (
                  <button
                    key={dateOption.date}
                    onClick={() => {
                      setSelectedDate(dateOption.date);
                      setSelectedTime(''); // Reset time when date changes
                    }}
                    className={`p-4 border rounded-lg text-center transition-all duration-200 ${
                      selectedDate === dateOption.date
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="font-medium">
                      {new Date(dateOption.date).toLocaleDateString('id-ID', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="text-sm mt-1">
                      {new Date(dateOption.date).toLocaleDateString('id-ID', {
                        weekday: 'short'
                      })}
                    </div>
                    <div className="text-xs mt-1 opacity-75">
                      {dateOption.availableSlots.length} slots
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Select New Time</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {selectedDateSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 border rounded-lg text-center transition-all duration-200 ${
                        selectedTime === time
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Reason for Rescheduling */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Reason for Rescheduling (Optional)</h2>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Please let us know why you need to reschedule this appointment..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Summary</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Doctor</label>
                  <p className="text-gray-900">{currentAppointment.doctorName}</p>
                  <p className="text-sm text-gray-600">{currentAppointment.doctorSpecialty}</p>
                </div>

                {selectedDate && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">New Date</label>
                    <p className="text-blue-600 font-medium">
                      {new Date(selectedDate).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}

                {selectedTime && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">New Time</label>
                    <p className="text-blue-600 font-medium">{selectedTime}</p>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Consultation Fee</span>
                    <span className="font-semibold">{formatCurrency(currentAppointment.fee)}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    No additional charges for rescheduling
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <button
                onClick={handleReschedule}
                disabled={!selectedDate || !selectedTime}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                Reschedule Appointment
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                You can reschedule up to 24 hours before your appointment
              </p>
            </div>

            {/* Important Notes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-yellow-900 mb-2">Important Notes</h3>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Rescheduling is free of charge</li>
                <li>• Changes must be made at least 2 hours in advance</li>
                <li>• Confirmation will be sent via email and SMS</li>
                <li>• Contact us if you need to cancel instead</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReschedulePage;