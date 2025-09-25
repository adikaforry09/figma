import React, { useState } from 'react';
import { Heart, CheckCircle, Plus, Minus, Calendar, Clock, User } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

interface TestItem {
  id: string;
  name: string;
  description: string;
  included: boolean;
  optional: boolean;
  price: number;
}

interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  tests: TestItem[];
  recommended: string[];
  features: string[];
}

const McuPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [customTests, setCustomTests] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);

  const packages: Package[] = [
    {
      id: 'basic',
      name: 'Basic Health Package',
      description: 'Essential health screening for general wellness',
      price: 1500000,
      duration: '2-3 hours',
      recommended: ['Young adults (18-35 years)', 'Annual health check', 'First-time screening'],
      features: [
        'Doctor consultation',
        'Basic lab tests',
        'Physical examination',
        'Health report with recommendations'
      ],
      tests: [
        { id: '1', name: 'Complete Blood Count', description: 'Check blood cell counts', included: true, optional: false, price: 0 },
        { id: '2', name: 'Blood Sugar Level', description: 'Diabetes screening', included: true, optional: false, price: 0 },
        { id: '3', name: 'Cholesterol Test', description: 'Heart health screening', included: true, optional: false, price: 0 },
        { id: '4', name: 'Blood Pressure Check', description: 'Cardiovascular screening', included: true, optional: false, price: 0 },
        { id: '5', name: 'BMI Assessment', description: 'Body mass index calculation', included: true, optional: false, price: 0 },
        { id: '6', name: 'Vision Test', description: 'Eye health screening', included: false, optional: true, price: 100000 },
        { id: '7', name: 'Hearing Test', description: 'Audio screening', included: false, optional: true, price: 150000 }
      ]
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive Health Package',
      description: 'Thorough health examination with advanced screenings',
      price: 3500000,
      duration: '4-5 hours',
      recommended: ['Adults (35-55 years)', 'Family history of diseases', 'Executive health check'],
      features: [
        'Specialist consultations',
        'Advanced lab tests',
        'Imaging studies',
        'Detailed health report',
        'Follow-up consultation included'
      ],
      tests: [
        { id: '1', name: 'Complete Blood Count', description: 'Comprehensive blood analysis', included: true, optional: false, price: 0 },
        { id: '2', name: 'Lipid Profile', description: 'Complete cholesterol screening', included: true, optional: false, price: 0 },
        { id: '3', name: 'Liver Function Test', description: 'Liver health assessment', included: true, optional: false, price: 0 },
        { id: '4', name: 'Kidney Function Test', description: 'Kidney health evaluation', included: true, optional: false, price: 0 },
        { id: '5', name: 'Thyroid Function', description: 'Thyroid hormone levels', included: true, optional: false, price: 0 },
        { id: '6', name: 'ECG', description: 'Heart rhythm analysis', included: true, optional: false, price: 0 },
        { id: '7', name: 'Chest X-Ray', description: 'Lung and heart imaging', included: true, optional: false, price: 0 },
        { id: '8', name: 'Abdominal Ultrasound', description: 'Internal organ imaging', included: false, optional: true, price: 400000 },
        { id: '9', name: 'Stress Test', description: 'Cardiac stress evaluation', included: false, optional: true, price: 500000 }
      ]
    },
    {
      id: 'premium',
      name: 'Premium Executive Package',
      description: 'Complete executive health screening with premium services',
      price: 6000000,
      duration: '6-7 hours',
      recommended: ['Executives and professionals', 'Age 45+', 'High-stress lifestyle'],
      features: [
        'Multiple specialist consultations',
        'Premium diagnostic tests',
        'Advanced imaging',
        'Executive health report',
        'Nutritionist consultation',
        'Priority scheduling',
        'VIP lounge access'
      ],
      tests: [
        { id: '1', name: 'Advanced Blood Panel', description: 'Comprehensive blood analysis', included: true, optional: false, price: 0 },
        { id: '2', name: 'Cardiac Assessment', description: 'Complete heart evaluation', included: true, optional: false, price: 0 },
        { id: '3', name: 'Full Body CT Scan', description: 'Comprehensive body imaging', included: true, optional: false, price: 0 },
        { id: '4', name: 'Cancer Markers', description: 'Early cancer detection', included: true, optional: false, price: 0 },
        { id: '5', name: 'Hormone Panel', description: 'Complete hormone evaluation', included: true, optional: false, price: 0 },
        { id: '6', name: 'Bone Density Test', description: 'Osteoporosis screening', included: true, optional: false, price: 0 },
        { id: '7', name: 'Sleep Study', description: 'Sleep disorder evaluation', included: false, optional: true, price: 800000 },
        { id: '8', name: 'Nutritional Analysis', description: 'Complete nutrition assessment', included: false, optional: true, price: 300000 }
      ]
    }
  ];

  const timeSlots = [
    '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00', '11:30', '13:00', '13:30'
  ];

  const selectedPackageData = packages.find(pkg => pkg.id === selectedPackage);

  const toggleCustomTest = (testId: string) => {
    setCustomTests(prev =>
      prev.includes(testId)
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const getCustomizedPrice = () => {
    if (!selectedPackageData) return 0;
    
    const basePrice = selectedPackageData.price;
    const additionalPrice = selectedPackageData.tests
      .filter(test => test.optional && customTests.includes(test.id))
      .reduce((total, test) => total + test.price, 0);
    
    return basePrice + additionalPrice;
  };

  const handleBooking = () => {
    if (!selectedPackage || !selectedDate || !selectedTime) {
      alert('Please select a package, date, and time');
      return;
    }

    console.log('Booking MCU package:', {
      package: selectedPackage,
      customTests,
      date: selectedDate,
      time: selectedTime,
      totalPrice: getCustomizedPrice()
    });

    alert('Medical check-up package booked successfully!');
    setShowBookingForm(false);
    setSelectedPackage(null);
    setCustomTests([]);
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Heart className="h-16 w-16 text-red-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Medical Check-Up Packages</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive health screening packages designed to detect health issues early 
            and maintain your well-being with personalized care from our medical experts.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-lg shadow-sm border-2 transition-all duration-200 ${
                selectedPackage === pkg.id
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-blue-300'
              } ${pkg.id === 'comprehensive' ? 'transform lg:scale-105 lg:shadow-lg' : ''}`}
            >
              {pkg.id === 'comprehensive' && (
                <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                  <span className="text-sm font-semibold">MOST POPULAR</span>
                </div>
              )}
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {formatCurrency(pkg.price)}
                  </div>
                  <p className="text-sm text-gray-500">Duration: {pkg.duration}</p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended For */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Recommended For:</h4>
                  <ul className="space-y-1">
                    {pkg.recommended.map((rec, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPackage(pkg.id);
                    setShowBookingForm(true);
                  }}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                    pkg.id === 'comprehensive'
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Select Package
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        {showBookingForm && selectedPackageData && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Customize Your {selectedPackageData.name}
                  </h3>
                  <button
                    onClick={() => setShowBookingForm(false)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Package Details */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Package Tests</h4>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {selectedPackageData.tests.map((test) => (
                        <div
                          key={test.id}
                          className={`p-4 border rounded-lg ${
                            test.included
                              ? 'bg-green-50 border-green-200'
                              : test.optional && customTests.includes(test.id)
                              ? 'bg-blue-50 border-blue-200'
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h5 className="font-medium text-gray-900">{test.name}</h5>
                              <p className="text-sm text-gray-600 mt-1">{test.description}</p>
                              {test.optional && test.price > 0 && (
                                <p className="text-sm font-medium text-blue-600 mt-1">
                                  Additional: {formatCurrency(test.price)}
                                </p>
                              )}
                            </div>
                            <div className="ml-4">
                              {test.included ? (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              ) : test.optional ? (
                                <button
                                  onClick={() => toggleCustomTest(test.id)}
                                  className={`p-1 rounded transition-colors duration-200 ${
                                    customTests.includes(test.id)
                                      ? 'text-blue-600 hover:text-blue-700'
                                      : 'text-gray-400 hover:text-gray-600'
                                  }`}
                                >
                                  {customTests.includes(test.id) ? (
                                    <Minus className="h-5 w-5" />
                                  ) : (
                                    <Plus className="h-5 w-5" />
                                  )}
                                </button>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking Form */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Schedule Your Check-up</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select Date
                        </label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select Time
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map(time => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`p-2 text-sm border rounded-md transition-colors duration-200 ${
                                selectedTime === time
                                  ? 'bg-blue-600 text-white border-blue-600'
                                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Price Summary */}
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-900 mb-3">Price Summary</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Base Package:</span>
                            <span className="font-medium">{formatCurrency(selectedPackageData.price)}</span>
                          </div>
                          {customTests.length > 0 && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Additional Tests:</span>
                              <span className="font-medium">
                                {formatCurrency(getCustomizedPrice() - selectedPackageData.price)}
                              </span>
                            </div>
                          )}
                          <div className="border-t pt-2 flex justify-between">
                            <span className="font-semibold text-gray-900">Total:</span>
                            <span className="font-bold text-lg text-blue-600">
                              {formatCurrency(getCustomizedPrice())}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Important Notes */}
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h5 className="font-semibold text-yellow-900 mb-2">Important Notes:</h5>
                        <ul className="text-sm text-yellow-800 space-y-1">
                          <li>• Fast for 10-12 hours before your appointment</li>
                          <li>• Bring a valid ID and insurance card</li>
                          <li>• Wear comfortable, loose-fitting clothing</li>
                          <li>• Arrive 30 minutes before your scheduled time</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex space-x-3 mt-6">
                      <button
                        onClick={() => setShowBookingForm(false)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleBooking}
                        disabled={!selectedDate || !selectedTime}
                        className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        Book Check-up
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Why Choose Our MCU Packages */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Choose Our Medical Check-up Packages?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🏥',
                title: 'State-of-the-Art Facilities',
                description: 'Modern equipment and comfortable examination rooms'
              },
              {
                icon: '👨‍⚕️',
                title: 'Expert Medical Team',
                description: 'Experienced doctors and healthcare professionals'
              },
              {
                icon: '📊',
                title: 'Comprehensive Reports',
                description: 'Detailed health reports with personalized recommendations'
              },
              {
                icon: '⏰',
                title: 'Convenient Scheduling',
                description: 'Flexible appointment times to fit your schedule'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default McuPage;