import React, { useState } from 'react';
import { Search, Filter, MapPin, Star, Calendar, Phone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  location: string;
  languages: string[];
  experience: number;
  availableToday: boolean;
  nextAvailable: string;
  education: string;
  about: string;
}

const DoctorsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [availableToday, setAvailableToday] = useState(false);

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.9,
      reviewCount: 127,
      consultationFee: 500000,
      location: 'Jakarta Selatan',
      languages: ['Indonesian', 'English'],
      experience: 12,
      availableToday: true,
      nextAvailable: '14:30',
      education: 'MD, Harvard Medical School',
      about: 'Specialized in interventional cardiology with over 12 years of experience in treating heart conditions.'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialty: 'Neurology',
      image: 'https://images.pexels.com/photos/6627613/pexels-photo-6627613.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.8,
      reviewCount: 89,
      consultationFee: 600000,
      location: 'Jakarta Pusat',
      languages: ['Indonesian', 'English', 'Mandarin'],
      experience: 15,
      availableToday: false,
      nextAvailable: 'Tomorrow, 09:00',
      education: 'MD, National University of Singapore',
      about: 'Expert neurologist specializing in stroke treatment and neurological rehabilitation.'
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      specialty: 'Pediatrics',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.9,
      reviewCount: 156,
      consultationFee: 400000,
      location: 'Jakarta Timur',
      languages: ['Indonesian', 'English', 'Hindi'],
      experience: 10,
      availableToday: true,
      nextAvailable: '16:00',
      education: 'MD, All India Institute of Medical Sciences',
      about: 'Compassionate pediatrician with expertise in child development and preventive care.'
    },
    {
      id: '4',
      name: 'Dr. Ahmad Rahman',
      specialty: 'Orthopedics',
      image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.7,
      reviewCount: 203,
      consultationFee: 550000,
      location: 'Jakarta Barat',
      languages: ['Indonesian', 'English', 'Arabic'],
      experience: 18,
      availableToday: true,
      nextAvailable: '11:45',
      education: 'MD, University of Indonesia',
      about: 'Senior orthopedic surgeon specializing in joint replacement and sports injury treatment.'
    },
    {
      id: '5',
      name: 'Dr. Lisa Wong',
      specialty: 'Dermatology',
      image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.8,
      reviewCount: 94,
      consultationFee: 450000,
      location: 'Jakarta Selatan',
      languages: ['Indonesian', 'English'],
      experience: 8,
      availableToday: false,
      nextAvailable: 'Monday, 10:00',
      education: 'MD, Stanford University',
      about: 'Dermatologist with focus on cosmetic dermatology and skin cancer prevention.'
    },
    {
      id: '6',
      name: 'Dr. Budi Santoso',
      specialty: 'General Practice',
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.6,
      reviewCount: 312,
      consultationFee: 300000,
      location: 'Jakarta Pusat',
      languages: ['Indonesian', 'English'],
      experience: 20,
      availableToday: true,
      nextAvailable: '13:15',
      education: 'MD, University of Indonesia',
      about: 'Experienced general practitioner providing comprehensive primary healthcare services.'
    }
  ];

  const specialties = ['All Specialties', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'General Practice'];
  const locations = ['All Locations', 'Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Timur', 'Jakarta Barat', 'Jakarta Utara'];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All Specialties' || 
                             doctor.specialty === selectedSpecialty;
    const matchesLocation = selectedLocation === '' || selectedLocation === 'All Locations' || 
                           doctor.location === selectedLocation;
    const matchesAvailability = !availableToday || doctor.availableToday;

    return matchesSearch && matchesSpecialty && matchesLocation && matchesAvailability;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Find Doctors</h1>
          <p className="text-gray-600 mt-2">
            Search for specialists and book appointments with our experienced doctors
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Specialty Filter */}
            <div>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="flex items-center mt-4 space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={availableToday}
                onChange={(e) => setAvailableToday(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Available today</span>
            </label>
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
              <div className="relative">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-48 object-cover"
                />
                {doctor.availableToday && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Available Today
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                  <p className="text-sm text-gray-500 mt-1">{doctor.education}</p>
                </div>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-900">{doctor.rating}</span>
                  <span className="ml-1 text-sm text-gray-500">({doctor.reviewCount} reviews)</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {doctor.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {doctor.experience} years experience
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(doctor.consultationFee)}
                  </span>
                  <span className="text-sm text-gray-500">per consultation</span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 line-clamp-2">{doctor.about}</p>
                </div>

                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-gray-600">Next available:</span>
                  <span className={`font-medium ${doctor.availableToday ? 'text-green-600' : 'text-orange-600'}`}>
                    {doctor.nextAvailable}
                  </span>
                </div>

                <div className="flex space-x-2">
                  <Link
                    to={`/appointments?doctor=${doctor.id}`}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 text-center text-sm font-medium"
                  >
                    Book Now
                  </Link>
                  <button className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
                    <Phone className="h-4 w-4 text-gray-600" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {doctor.languages.map((language, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or browse all available doctors.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsPage;