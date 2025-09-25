import React, { useState } from 'react';
import { Calendar, Filter, FileText, User, MapPin, Clock, ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

interface HistoryRecord {
  id: string;
  type: 'consultation' | 'lab-test' | 'checkup' | 'prescription';
  title: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  time: string;
  location: string;
  status: 'completed' | 'in-progress' | 'cancelled';
  cost: number;
  description: string;
  relatedRecords?: string[];
  hasResults?: boolean;
  hasPrescription?: boolean;
}

const HistoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const records: HistoryRecord[] = [
    {
      id: '1',
      type: 'consultation',
      title: 'Cardiology Consultation',
      doctorName: 'Dr. Sarah Johnson',
      doctorSpecialty: 'Cardiology',
      date: '2024-01-15',
      time: '14:30',
      location: 'Jakarta Selatan - Room 302',
      status: 'completed',
      cost: 500000,
      description: 'Follow-up consultation for cardiac health. Patient showed improvement in symptoms.',
      relatedRecords: ['2', '3'],
      hasResults: true,
      hasPrescription: true
    },
    {
      id: '2',
      type: 'lab-test',
      title: 'Lipid Profile Test',
      doctorName: 'Dr. Sarah Johnson',
      doctorSpecialty: 'Cardiology',
      date: '2024-01-10',
      time: '08:30',
      location: 'Laboratory - Floor 2',
      status: 'completed',
      cost: 200000,
      description: 'Comprehensive cholesterol and lipid analysis. Results within normal range.',
      hasResults: true
    },
    {
      id: '3',
      type: 'prescription',
      title: 'Cardiac Medication',
      doctorName: 'Dr. Sarah Johnson',
      doctorSpecialty: 'Cardiology',
      date: '2024-01-15',
      time: '15:00',
      location: 'Pharmacy',
      status: 'completed',
      cost: 350000,
      description: 'Prescribed medication for blood pressure management and heart health.'
    },
    {
      id: '4',
      type: 'checkup',
      title: 'Annual Health Check-up',
      doctorName: 'Dr. Budi Santoso',
      doctorSpecialty: 'General Practice',
      date: '2024-01-05',
      time: '09:00',
      location: 'Check-up Center',
      status: 'completed',
      cost: 1500000,
      description: 'Comprehensive annual health screening including various tests and examinations.',
      hasResults: true,
      relatedRecords: ['5', '6', '7']
    },
    {
      id: '5',
      type: 'lab-test',
      title: 'Complete Blood Count',
      doctorName: 'Dr. Budi Santoso',
      doctorSpecialty: 'General Practice',
      date: '2024-01-05',
      time: '09:30',
      location: 'Laboratory - Floor 2',
      status: 'completed',
      cost: 150000,
      description: 'Basic blood test as part of annual health screening.',
      hasResults: true
    },
    {
      id: '6',
      type: 'consultation',
      title: 'Orthopedic Consultation',
      doctorName: 'Dr. Ahmad Rahman',
      doctorSpecialty: 'Orthopedics',
      date: '2023-12-20',
      time: '11:45',
      location: 'Jakarta Barat - Room 105',
      status: 'completed',
      cost: 550000,
      description: 'Knee pain assessment and treatment recommendation.',
      hasPrescription: true
    },
    {
      id: '7',
      type: 'lab-test',
      title: 'X-Ray Knee Joint',
      doctorName: 'Dr. Ahmad Rahman',
      doctorSpecialty: 'Orthopedics',
      date: '2023-12-22',
      time: '14:00',
      location: 'Radiology Department',
      status: 'completed',
      cost: 300000,
      description: 'X-ray imaging of knee joint to assess joint health.',
      hasResults: true
    }
  ];

  const recordTypes = ['All Types', 'Consultation', 'Lab Test', 'Check-up', 'Prescription'];
  const doctors = ['All Doctors', ...Array.from(new Set(records.map(r => r.doctorName)))];
  const sortOptions = [
    { value: 'date-desc', label: 'Newest First' },
    { value: 'date-asc', label: 'Oldest First' },
    { value: 'cost-desc', label: 'Highest Cost' },
    { value: 'cost-asc', label: 'Lowest Cost' },
    { value: 'type', label: 'By Type' }
  ];

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === '' || selectedType === 'All Types' || 
                       record.type === selectedType.toLowerCase().replace(' ', '-');
    const matchesDoctor = selectedDoctor === '' || selectedDoctor === 'All Doctors' || 
                         record.doctorName === selectedDoctor;
    
    let matchesDateRange = true;
    if (dateRange) {
      const recordDate = new Date(record.date);
      const now = new Date();
      switch (dateRange) {
        case 'last-7-days':
          matchesDateRange = recordDate >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'last-30-days':
          matchesDateRange = recordDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case 'last-3-months':
          matchesDateRange = recordDate >= new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
        case 'last-year':
          matchesDateRange = recordDate >= new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          break;
      }
    }

    return matchesSearch && matchesType && matchesDoctor && matchesDateRange;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'cost-desc':
        return b.cost - a.cost;
      case 'cost-asc':
        return a.cost - b.cost;
      case 'type':
        return a.type.localeCompare(b.type);
      default:
        return 0;
    }
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'consultation': return '👨‍⚕️';
      case 'lab-test': return '🔬';
      case 'checkup': return '📋';
      case 'prescription': return '💊';
      default: return '📄';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-100 text-blue-800';
      case 'lab-test': return 'bg-green-100 text-green-800';
      case 'checkup': return 'bg-purple-100 text-purple-800';
      case 'prescription': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalCost = filteredRecords.reduce((total, record) => total + record.cost, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Medical History</h1>
          <p className="text-gray-600 mt-2">
            View your complete medical records and treatment history
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Records</p>
                <p className="text-2xl font-bold text-gray-900">{filteredRecords.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <User className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Consultations</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredRecords.filter(r => r.type === 'consultation').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Lab Tests</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredRecords.filter(r => r.type === 'lab-test').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                ₹
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalCost)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {recordTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {doctors.map(doctor => (
                <option key={doctor} value={doctor}>{doctor}</option>
              ))}
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Time</option>
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-3-months">Last 3 Months</option>
              <option value="last-year">Last Year</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Records List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No records found</h3>
              <p className="text-gray-600">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredRecords.map((record) => (
                <div key={record.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="text-2xl">{getTypeIcon(record.type)}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{record.title}</h3>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(record.type)}`}>
                              {record.type.replace('-', ' ')}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                              {record.status}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-blue-600 font-medium mb-1">{record.doctorName}</p>
                        <p className="text-sm text-gray-600 mb-3">{record.doctorSpecialty}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            {new Date(record.date).toLocaleDateString('id-ID', {
                              weekday: 'short',
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {record.time}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {record.location}
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4">{record.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <span className="text-lg font-bold text-gray-900">
                              {formatCurrency(record.cost)}
                            </span>
                            <div className="flex space-x-2">
                              {record.hasResults && (
                                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                  📊 Results Available
                                </span>
                              )}
                              {record.hasPrescription && (
                                <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  💊 Prescription
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            {record.hasResults && (
                              <Link
                                to={`/records/preview/${record.id}`}
                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                              >
                                View Results
                              </Link>
                            )}
                            <button className="text-gray-400 hover:text-gray-600">
                              <ChevronRight className="h-5 w-5" />
                            </button>
                          </div>
                        </div>

                        {record.relatedRecords && record.relatedRecords.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-600 mb-2">
                              Related Records ({record.relatedRecords.length}):
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {record.relatedRecords.map(relatedId => {
                                const relatedRecord = records.find(r => r.id === relatedId);
                                return relatedRecord ? (
                                  <span
                                    key={relatedId}
                                    className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                  >
                                    {getTypeIcon(relatedRecord.type)} {relatedRecord.title}
                                  </span>
                                ) : null;
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;