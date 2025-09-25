import React, { useState } from 'react';
import { Download, FileText, Calendar, Shield, CheckCircle, AlertCircle, Filter, Search } from 'lucide-react';

interface MedicalRecord {
  id: string;
  type: 'appointment' | 'lab-result' | 'prescription' | 'checkup' | 'imaging';
  title: string;
  doctorName: string;
  date: string;
  fileSize: string;
  format: 'PDF' | 'JPG' | 'PNG';
  category: string;
  description: string;
  isVerified: boolean;
  downloadCount: number;
}

const RecordsDownloadPage: React.FC = () => {
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const records: MedicalRecord[] = [
    {
      id: '1',
      type: 'appointment',
      title: 'Cardiology Consultation Report',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      fileSize: '2.3 MB',
      format: 'PDF',
      category: 'Consultations',
      description: 'Complete consultation report including diagnosis and treatment recommendations',
      isVerified: true,
      downloadCount: 0
    },
    {
      id: '2',
      type: 'lab-result',
      title: 'Lipid Profile Test Results',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-01-10',
      fileSize: '1.1 MB',
      format: 'PDF',
      category: 'Laboratory',
      description: 'Comprehensive cholesterol and lipid analysis results',
      isVerified: true,
      downloadCount: 2
    },
    {
      id: '3',
      type: 'prescription',
      title: 'Cardiac Medication Prescription',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      fileSize: '0.8 MB',
      format: 'PDF',
      category: 'Prescriptions',
      description: 'Detailed prescription for blood pressure and heart medications',
      isVerified: true,
      downloadCount: 1
    },
    {
      id: '4',
      type: 'checkup',
      title: 'Annual Health Screening Report',
      doctorName: 'Dr. Budi Santoso',
      date: '2024-01-05',
      fileSize: '4.7 MB',
      format: 'PDF',
      category: 'Health Screenings',
      description: 'Comprehensive annual health check-up results and recommendations',
      isVerified: true,
      downloadCount: 0
    },
    {
      id: '5',
      type: 'lab-result',
      title: 'Complete Blood Count Results',
      doctorName: 'Dr. Budi Santoso',
      date: '2024-01-05',
      fileSize: '0.9 MB',
      format: 'PDF',
      category: 'Laboratory',
      description: 'CBC test results as part of annual health screening',
      isVerified: true,
      downloadCount: 1
    },
    {
      id: '6',
      type: 'imaging',
      title: 'Knee X-Ray Images',
      doctorName: 'Dr. Ahmad Rahman',
      date: '2023-12-22',
      fileSize: '3.2 MB',
      format: 'JPG',
      category: 'Imaging',
      description: 'X-ray images of knee joint for orthopedic assessment',
      isVerified: true,
      downloadCount: 0
    },
    {
      id: '7',
      type: 'appointment',
      title: 'Orthopedic Consultation Report',
      doctorName: 'Dr. Ahmad Rahman',
      date: '2023-12-20',
      fileSize: '1.8 MB',
      format: 'PDF',
      category: 'Consultations',
      description: 'Orthopedic consultation report for knee pain assessment',
      isVerified: true,
      downloadCount: 1
    },
    {
      id: '8',
      type: 'lab-result',
      title: 'Thyroid Function Test',
      doctorName: 'Dr. Lisa Wong',
      date: '2023-12-10',
      fileSize: '1.3 MB',
      format: 'PDF',
      category: 'Laboratory',
      description: 'Complete thyroid hormone panel results',
      isVerified: false,
      downloadCount: 0
    }
  ];

  const categories = ['All Categories', 'Consultations', 'Laboratory', 'Prescriptions', 'Health Screenings', 'Imaging'];
  const types = ['All Types', 'Appointment', 'Lab Result', 'Prescription', 'Checkup', 'Imaging'];

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'All Categories' || 
                           record.category === selectedCategory;
    const matchesType = selectedType === '' || selectedType === 'All Types' || 
                       record.type === selectedType.toLowerCase().replace(' ', '-');
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleRecordSelection = (recordId: string) => {
    setSelectedRecords(prev =>
      prev.includes(recordId)
        ? prev.filter(id => id !== recordId)
        : [...prev, recordId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRecords.length === filteredRecords.length) {
      setSelectedRecords([]);
    } else {
      setSelectedRecords(filteredRecords.map(record => record.id));
    }
  };

  const handleDownload = (recordId?: string) => {
    if (recordId) {
      // Download single record
      const record = records.find(r => r.id === recordId);
      if (record) {
        console.log('Downloading:', record.title);
        // Simulate download
        alert(`Downloading: ${record.title}`);
      }
    } else if (selectedRecords.length > 0) {
      // Download selected records
      setShowConfirmation(true);
    }
  };

  const confirmBulkDownload = () => {
    console.log('Bulk downloading records:', selectedRecords);
    alert(`Downloading ${selectedRecords.length} records as a ZIP file`);
    setShowConfirmation(false);
    setSelectedRecords([]);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'appointment': return '📋';
      case 'lab-result': return '🔬';
      case 'prescription': return '💊';
      case 'checkup': return '🩺';
      case 'imaging': return '📸';
      default: return '📄';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'appointment': return 'bg-blue-100 text-blue-800';
      case 'lab-result': return 'bg-green-100 text-green-800';
      case 'prescription': return 'bg-orange-100 text-orange-800';
      case 'checkup': return 'bg-purple-100 text-purple-800';
      case 'imaging': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalFileSize = selectedRecords.reduce((total, recordId) => {
    const record = records.find(r => r.id === recordId);
    return total + (record ? parseFloat(record.fileSize) : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Download Medical Records</h1>
            <p className="text-gray-600 mt-2">
              Access and download your complete medical records securely
            </p>
          </div>
          {selectedRecords.length > 0 && (
            <button
              onClick={() => handleDownload()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
            >
              <Download className="h-5 w-5" />
              <span>Download Selected ({selectedRecords.length})</span>
            </button>
          )}
        </div>

        {/* Security Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <Shield className="h-6 w-6 text-yellow-600 mt-1 mr-3" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-2">Security & Privacy Notice</h3>
              <p className="text-yellow-800 text-sm mb-3">
                Your medical records are protected and encrypted. Downloads are logged for security purposes.
                Please keep your downloaded files secure and do not share them with unauthorized parties.
              </p>
              <ul className="text-yellow-800 text-sm space-y-1">
                <li>• Files are digitally signed for authenticity verification</li>
                <li>• Download activity is monitored and logged</li>
                <li>• Records remain available for future access</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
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
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <button
              onClick={handleSelectAll}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              {selectedRecords.length === filteredRecords.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>

          {selectedRecords.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 font-medium">
                {selectedRecords.length} record{selectedRecords.length !== 1 ? 's' : ''} selected 
                ({totalFileSize.toFixed(1)} MB total)
              </p>
            </div>
          )}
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
                  <div className="flex items-start space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedRecords.includes(record.id)}
                      onChange={() => handleRecordSelection(record.id)}
                      className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    
                    <div className="text-2xl">{getTypeIcon(record.type)}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{record.title}</h3>
                          <p className="text-blue-600 font-medium">{record.doctorName}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {record.isVerified ? (
                            <CheckCircle className="h-5 w-5 text-green-500" title="Verified Record" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-yellow-500" title="Pending Verification" />
                          )}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(record.type)}`}>
                            {record.type.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{record.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(record.date).toLocaleDateString('id-ID')}
                          </div>
                          <div className="flex items-center">
                            <FileText className="h-4 w-4 mr-1" />
                            {record.format} • {record.fileSize}
                          </div>
                          <span className="text-gray-500">
                            Downloaded {record.downloadCount} time{record.downloadCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleDownload(record.id)}
                            disabled={!record.isVerified}
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </button>
                        </div>
                      </div>
                      
                      {!record.isVerified && (
                        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                          <p className="text-yellow-800 text-sm">
                            <AlertCircle className="h-4 w-4 inline mr-1" />
                            This record is pending verification and will be available for download soon.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bulk Download Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <Download className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                
                <h3 className="text-lg font-medium text-gray-900 text-center mb-4">
                  Confirm Bulk Download
                </h3>
                
                <div className="text-center mb-6">
                  <p className="text-gray-600 mb-2">
                    You are about to download {selectedRecords.length} medical records
                  </p>
                  <p className="text-sm text-gray-500">
                    Total size: {totalFileSize.toFixed(1)} MB
                  </p>
                  <p className="text-sm text-gray-500">
                    Files will be compressed into a ZIP archive
                  </p>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-6">
                  <p className="text-yellow-800 text-sm">
                    <Shield className="h-4 w-4 inline mr-1" />
                    This download will be logged for security purposes
                  </p>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmBulkDownload}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordsDownloadPage;