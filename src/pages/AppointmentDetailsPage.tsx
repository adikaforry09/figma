import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Phone, Mail, ArrowLeft, Edit, X, User, CreditCard, FileText } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

const AppointmentDetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock appointment data - in real app, this would be fetched based on id
  const appointment = {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    doctorSpecialty: 'Cardiology',
    doctorImage: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
    doctorPhone: '+62 21 5555 0001',
    doctorEmail: 'sarah.johnson@zafirohospital.com',
    date: '2024-01-25',
    time: '14:30',
    duration: '30 minutes',
    type: 'consultation',
    status: 'upcoming',
    location: 'Jakarta Selatan - Room 302',
    address: 'Jl. Kesehatan No. 123, Jakarta Selatan 12345',
    fee: 500000,
    paymentStatus: 'paid',
    paymentMethod: 'Credit Card',
    bookingDate: '2024-01-20',
    notes: 'Follow-up for cardiac check-up. Please bring previous test results.',
    instructions: [
      'Please arrive 15 minutes before your appointment',
      'Bring your ID card and insurance card',
      'Bring any previous medical records or test results',
      'Take prescribed medications as usual unless instructed otherwise'
    ],
    symptoms: 'Chest pain and shortness of breath',
    medicalHistory: 'Hypertension, previous cardiac episode in 2022'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleCancel = () => {
    // Handle appointment cancellation
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      console.log('Cancelling appointment:', id);
      // Redirect back to appointments
      navigate('/appointments');
    }
  };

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
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Appointment Details</h1>
            <p className="text-gray-600 mt-2">
              Appointment #{appointment.id} - {appointment.doctorName}
            </p>
          </div>
          <div className="flex space-x-3">
            {appointment.status === 'upcoming' && (
              <>
                <Link
                  to={`/appointments/reschedule/${appointment.id}`}
                  className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Reschedule
                </Link>
                <button
                  onClick={handleCancel}
                  className="flex items-center px-4 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50 transition-colors duration-200"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Doctor Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Doctor Information</h2>
              <div className="flex items-start space-x-4">
                <img
                  src={appointment.doctorImage}
                  alt={appointment.doctorName}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{appointment.doctorName}</h3>
                  <p className="text-blue-600 font-medium mb-3">{appointment.doctorSpecialty}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      {appointment.doctorPhone}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {appointment.doctorEmail}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Appointment Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center mb-3">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Date</p>
                      <p className="text-gray-600">
                        {new Date(appointment.date).toLocaleDateString('id-ID', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    <Clock className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Time</p>
                      <p className="text-gray-600">{appointment.time} ({appointment.duration})</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Location</p>
                      <p className="text-gray-600">{appointment.location}</p>
                      <p className="text-sm text-gray-500">{appointment.address}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center mb-3">
                    <FileText className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Consultation Type</p>
                      <p className="text-gray-600 capitalize">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    <User className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Status</p>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Booked On</p>
                      <p className="text-gray-600">
                        {new Date(appointment.bookingDate).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Medical Information</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Symptoms/Reason for Visit</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-md">{appointment.symptoms}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Relevant Medical History</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-md">{appointment.medicalHistory}</p>
                </div>
                {appointment.notes && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Doctor's Notes</h3>
                    <p className="text-gray-600 bg-blue-50 p-3 rounded-md border border-blue-200">{appointment.notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Pre-appointment Instructions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pre-appointment Instructions</h2>
              <ul className="space-y-2">
                {appointment.instructions.map((instruction, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Consultation Fee</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(appointment.fee)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Hospital Fee</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(50000)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-bold text-lg text-gray-900">{formatCurrency(appointment.fee + 50000)}</span>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Payment Status</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      appointment.paymentStatus === 'paid' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.paymentStatus}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-gray-600">Payment Method</span>
                    <div className="flex items-center">
                      <CreditCard className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-gray-900">{appointment.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200 flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  Add to Calendar
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200 flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  Print Appointment Details
                </button>
                <Link
                  to="/history"
                  className="block w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200 flex items-center"
                >
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  View Medical History
                </Link>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-red-900 mb-2">Emergency Contact</h2>
              <p className="text-red-700 text-sm mb-3">
                If you need immediate medical attention, call our emergency hotline:
              </p>
              <div className="text-center">
                <a
                  href="tel:119"
                  className="text-2xl font-bold text-red-600 hover:text-red-700"
                >
                  119
                </a>
                <p className="text-red-600 text-sm mt-1">24/7 Emergency Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetailsPage;