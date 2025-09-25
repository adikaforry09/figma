import React, { useState } from 'react';
import { Search, Calendar, FileText, Download, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

interface LabTest {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  preparation: string[];
  category: string;
  available: boolean;
}

interface BookedTest {
  id: string;
  testName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'processing';
  results?: string;
}

const LabPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'available' | 'booked' | 'results'>('available');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');

  const labTests: LabTest[] = [
    {
      id: '1',
      name: 'Complete Blood Count (CBC)',
      description: 'Comprehensive blood test to check overall health and detect various disorders',
      price: 150000,
      duration: '15 minutes',
      preparation: ['Fast for 8-12 hours before the test', 'Inform staff about any medications'],
      category: 'Blood Tests',
      available: true
    },
    {
      id: '2',
      name: 'Lipid Profile',
      description: 'Test to measure cholesterol and triglyceride levels',
      price: 200000,
      duration: '10 minutes',
      preparation: ['Fast for 12 hours before the test', 'Avoid alcohol 24 hours before'],
      category: 'Blood Tests',
      available: true
    },
    {
      id: '3',
      name: 'HbA1c (Diabetes Test)',
      description: 'Test to monitor blood sugar levels over the past 2-3 months',
      price: 180000,
      duration: '10 minutes',
      preparation: ['No fasting required'],
      category: 'Blood Tests',
      available: true
    },
    {
      id: '4',
      name: 'Thyroid Function Test',
      description: 'Tests to check how well your thyroid is working',
      price: 250000,
      duration: '15 minutes',
      preparation: ['No special preparation required', 'Inform about thyroid medications'],
      category: 'Hormone Tests',
      available: true
    },
    {
      id: '5',
      name: 'Liver Function Test',
      description: 'Blood tests to check how well your liver is working',
      price: 220000,
      duration: '15 minutes',
      preparation: ['Fast for 10-12 hours', 'Avoid alcohol for 24 hours'],
      category: 'Blood Tests',
      available: true
    },
    {
      id: '6',
      name: 'Kidney Function Test',
      description: 'Tests to evaluate how well your kidneys are functioning',
      price: 180000,
      duration: '10 minutes',
      preparation: ['No fasting required', 'Stay hydrated'],
      category: 'Blood Tests',
      available: true
    },
    {
      id: '7',
      name: 'Chest X-Ray',
      description: 'Imaging test to examine your chest, lungs, and heart',
      price: 300000,
      duration: '20 minutes',
      preparation: ['Remove jewelry and metal objects', 'Wear loose clothing'],
      category: 'Radiology',
      available: true
    },
    {
      id: '8',
      name: 'ECG (Electrocardiogram)',
      description: 'Test to check your heart rhythm and electrical activity',
      price: 150000,
      duration: '15 minutes',
      preparation: ['Avoid caffeine and smoking before the test', 'Wear comfortable clothing'],
      category: 'Cardiology',
      available: false
    }
  ];

  const bookedTests: BookedTest[] = [
    {
      id: '1',
      testName: 'Complete Blood Count (CBC)',
      date: '2024-01-22',
      time: '09:00',
      status: 'scheduled'
    },
    {
      id: '2',
      testName: 'Lipid Profile',
      date: '2024-01-15',
      time: '08:30',
      status: 'completed',
      results: 'lab-results-lipid-profile-20240115.pdf'
    },
    {
      id: '3',
      testName: 'Thyroid Function Test',
      date: '2024-01-18',
      time: '10:00',
      status: 'processing'
    }
  ];

  const categories = ['All Categories', 'Blood Tests', 'Hormone Tests', 'Radiology', 'Cardiology', 'Microbiology'];

  const timeSlots = [
    '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00', '11:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  const filteredTests = labTests.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'All Categories' || 
                           test.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleTestSelection = (testId: string) => {
    setSelectedTests(prev =>
      prev.includes(testId)
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const handleBooking = () => {
    if (selectedTests.length === 0 || !bookingDate || !bookingTime) {
      alert('Please select tests, date, and time');
      return;
    }

    console.log('Booking tests:', {
      tests: selectedTests,
      date: bookingDate,
      time: bookingTime
    });

    // Reset selections
    setSelectedTests([]);
    setBookingDate('');
    setBookingTime('');
    alert('Tests booked successfully!');
  };

  const getTotalPrice = () => {
    return selectedTests.reduce((total, testId) => {
      const test = labTests.find(t => t.id === testId);
      return total + (test ? test.price : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Laboratory Services</h1>
          <p className="text-gray-600 mt-2">
            Book lab tests and view your results conveniently
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { key: 'available', label: 'Available Tests', count: labTests.filter(t => t.available).length },
                { key: 'booked', label: 'My Bookings', count: bookedTests.length },
                { key: 'results', label: 'Test Results', count: bookedTests.filter(t => t.status === 'completed').length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Available Tests Tab */}
            {activeTab === 'available' && (
              <div>
                {/* Search and Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="relative md:col-span-2">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search lab tests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Selected Tests Summary */}
                {selectedTests.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Selected Tests ({selectedTests.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-900 mb-1">Select Date</label>
                        <input
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="block w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-900 mb-1">Select Time</label>
                        <select
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="block w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Choose time</option>
                          {timeSlots.map(time => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-end">
                        <div className="w-full">
                          <p className="text-sm font-medium text-blue-900 mb-1">Total Price</p>
                          <p className="text-lg font-bold text-blue-900">{formatCurrency(getTotalPrice())}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={handleBooking}
                        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        Book Selected Tests
                      </button>
                      <button
                        onClick={() => setSelectedTests([])}
                        className="border border-blue-300 text-blue-700 px-6 py-2 rounded-md hover:bg-blue-50 transition-colors duration-200"
                      >
                        Clear Selection
                      </button>
                    </div>
                  </div>
                )}

                {/* Tests Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTests.map(test => (
                    <div
                      key={test.id}
                      className={`bg-white border rounded-lg p-6 transition-all duration-200 ${
                        test.available 
                          ? 'hover:shadow-md cursor-pointer' 
                          : 'opacity-60 cursor-not-allowed'
                      } ${
                        selectedTests.includes(test.id) 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => test.available && handleTestSelection(test.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{test.name}</h3>
                          <p className="text-sm text-gray-600 mb-3">{test.description}</p>
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {test.category}
                          </span>
                        </div>
                        {test.available && (
                          <input
                            type="checkbox"
                            checked={selectedTests.includes(test.id)}
                            onChange={() => handleTestSelection(test.id)}
                            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                        )}
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Duration:</span>
                          <span className="text-gray-900">{test.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-lg font-bold text-gray-900">{formatCurrency(test.price)}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            test.available 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {test.available ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Preparation:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {test.preparation.map((prep, index) => (
                            <li key={index} className="flex items-start">
                              <span className="flex-shrink-0 w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
                              {prep}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Booked Tests Tab */}
            {activeTab === 'booked' && (
              <div>
                {bookedTests.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No booked tests</h3>
                    <p className="text-gray-600">You haven't booked any lab tests yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookedTests.map(booking => (
                      <div key={booking.id} className="bg-white border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{booking.testName}</h3>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                {new Date(booking.date).toLocaleDateString('id-ID')}
                              </div>
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {booking.time}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1 capitalize">{booking.status}</span>
                            </span>
                            {booking.results && (
                              <button className="text-blue-600 hover:text-blue-700 transition-colors duration-200">
                                <Download className="h-5 w-5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Test Results Tab */}
            {activeTab === 'results' && (
              <div>
                {bookedTests.filter(test => test.status === 'completed').length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No test results available</h3>
                    <p className="text-gray-600">Your completed test results will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookedTests
                      .filter(test => test.status === 'completed')
                      .map(result => (
                        <div key={result.id} className="bg-white border border-gray-200 rounded-lg p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900">{result.testName}</h3>
                              <p className="text-sm text-gray-600 mt-1">
                                Test Date: {new Date(result.date).toLocaleDateString('id-ID')}
                              </p>
                              <p className="text-sm text-gray-600">
                                Results available for download
                              </p>
                            </div>
                            <div className="flex space-x-3">
                              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
                                <Download className="h-4 w-4 mr-2" />
                                Download PDF
                              </button>
                              <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200">
                                <FileText className="h-4 w-4 mr-2" />
                                View Online
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabPage;