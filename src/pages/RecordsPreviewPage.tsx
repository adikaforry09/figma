import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Printer as Print, Share2, ZoomIn, ZoomOut, RotateCw, FileText, Calendar, User, MapPin } from 'lucide-react';

const RecordsPreviewPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);

  // Mock record data - in real app, this would be fetched based on id
  const record = {
    id: '2',
    type: 'lab-result',
    title: 'Lipid Profile Test Results',
    doctorName: 'Dr. Sarah Johnson',
    doctorSpecialty: 'Cardiology',
    date: '2024-01-10',
    time: '08:30',
    location: 'Laboratory - Floor 2',
    fileSize: '1.1 MB',
    format: 'PDF',
    category: 'Laboratory',
    description: 'Comprehensive cholesterol and lipid analysis results',
    isVerified: true,
    downloadCount: 2,
    // Mock content - in real app, this would be the actual document/image
    content: {
      patientInfo: {
        name: 'John Doe',
        age: '34 years',
        gender: 'Male',
        patientId: 'ZH-2024-001234'
      },
      testResults: [
        { parameter: 'Total Cholesterol', value: '185', unit: 'mg/dL', range: '< 200', status: 'Normal' },
        { parameter: 'HDL Cholesterol', value: '52', unit: 'mg/dL', range: '> 40', status: 'Normal' },
        { parameter: 'LDL Cholesterol', value: '115', unit: 'mg/dL', range: '< 130', status: 'Normal' },
        { parameter: 'Triglycerides', value: '90', unit: 'mg/dL', range: '< 150', status: 'Normal' },
        { parameter: 'Non-HDL Cholesterol', value: '133', unit: 'mg/dL', range: '< 160', status: 'Normal' },
        { parameter: 'TC/HDL Ratio', value: '3.6', unit: '', range: '< 5.0', status: 'Normal' }
      ],
      interpretation: 'All lipid parameters are within normal ranges. Patient shows good cardiovascular risk profile.',
      recommendations: [
        'Continue current lifestyle and dietary habits',
        'Maintain regular physical activity',
        'Follow up in 12 months for routine monitoring',
        'Contact physician if any symptoms develop'
      ],
      labInfo: {
        collectedBy: 'Lab Tech Maria Santos',
        processedBy: 'Dr. Chemistry Analyst',
        reportedBy: 'Dr. Sarah Johnson',
        methodology: 'Enzymatic Colorimetric Method'
      }
    }
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'in' && zoom < 200) {
      setZoom(prev => prev + 25);
    } else if (direction === 'out' && zoom > 50) {
      setZoom(prev => prev - 25);
    }
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleDownload = () => {
    console.log('Downloading record:', record.id);
    alert(`Downloading: ${record.title}`);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: record.title,
        text: `Medical record: ${record.title}`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support native sharing
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'normal': return 'text-green-600 bg-green-100';
      case 'high': return 'text-red-600 bg-red-100';
      case 'low': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100 font-bold';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate(-1)}
                className="mr-4 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{record.title}</h1>
                <p className="text-gray-600">
                  {record.doctorName} • {new Date(record.date).toLocaleDateString('id-ID')}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Zoom Controls */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => handleZoom('out')}
                  disabled={zoom <= 50}
                  className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="px-3 py-1 text-sm font-medium text-gray-700 min-w-16 text-center">
                  {zoom}%
                </span>
                <button
                  onClick={() => handleZoom('in')}
                  disabled={zoom >= 200}
                  className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
              
              <button
                onClick={handleRotate}
                className="p-2 text-gray-600 hover:text-gray-800 bg-gray-100 rounded-lg"
                title="Rotate"
              >
                <RotateCw className="h-4 w-4" />
              </button>
              
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 hover:text-gray-800 bg-gray-100 rounded-lg"
                title="Share"
              >
                <Share2 className="h-4 w-4" />
              </button>
              
              <button
                onClick={handlePrint}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                <Print className="h-4 w-4 mr-2" />
                Print
              </button>
              
              <button
                onClick={handleDownload}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div 
          className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden"
          style={{ 
            transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
            transformOrigin: 'center top'
          }}
        >
          {/* Document Header */}
          <div className="bg-blue-600 text-white p-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold mb-2">Zafiro Hospital</h1>
                <p className="text-blue-100">Laboratory Report</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{record.title}</p>
                <p className="text-blue-100">Report ID: {record.id.toUpperCase()}-LAB-2024</p>
              </div>
            </div>
          </div>

          {/* Patient Information */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Patient Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Patient Name</p>
                    <p className="font-medium text-gray-900">{record.content.patientInfo.name}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="font-medium text-gray-900">{record.content.patientInfo.age}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Patient ID</p>
                    <p className="font-medium text-gray-900">{record.content.patientInfo.patientId}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Gender</p>
                    <p className="font-medium text-gray-900">{record.content.patientInfo.gender}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Test Information */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Test Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600">Collection Date</p>
                <p className="font-medium text-gray-900">
                  {new Date(record.date).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Collection Time</p>
                <p className="font-medium text-gray-900">{record.time}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Requesting Physician</p>
                <p className="font-medium text-gray-900">{record.doctorName}</p>
              </div>
            </div>
          </div>

          {/* Test Results */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Test Results</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Parameter</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Result</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Unit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Reference Range</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {record.content.testResults.map((result, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-900">{result.parameter}</td>
                      <td className="py-4 px-4 text-gray-900 font-semibold">{result.value}</td>
                      <td className="py-4 px-4 text-gray-600">{result.unit}</td>
                      <td className="py-4 px-4 text-gray-600">{result.range}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                          {result.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clinical Interpretation */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Clinical Interpretation</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-blue-800">{record.content.interpretation}</p>
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-3">Recommendations</h3>
            <ul className="space-y-2">
              {record.content.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-gray-700">{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Laboratory Information */}
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Laboratory Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Collected By</p>
                  <p className="font-medium text-gray-900">{record.content.labInfo.collectedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Processed By</p>
                  <p className="font-medium text-gray-900">{record.content.labInfo.processedBy}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Reported By</p>
                  <p className="font-medium text-gray-900">{record.content.labInfo.reportedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Methodology</p>
                  <p className="font-medium text-gray-900">{record.content.labInfo.methodology}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">
                This report is electronically generated and digitally signed.
              </p>
              <p className="text-xs text-gray-500">
                Zafiro Hospital Laboratory • Jl. Kesehatan No. 123, Jakarta 12345 • Tel: +62 21 1234 5678
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Report generated on: {new Date().toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordsPreviewPage;