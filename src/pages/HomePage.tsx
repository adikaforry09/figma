import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Clock, Users, Calendar, FileText, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const HomePage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      name: 'Live Queue',
      description: 'Monitor your position in real-time',
      icon: Clock,
      href: '/queue',
      color: 'bg-blue-500'
    },
    {
      name: 'Find Doctors',
      description: 'Search for specialists and book appointments',
      icon: Users,
      href: '/doctors',
      color: 'bg-green-500'
    },
    {
      name: 'Appointments',
      description: 'Manage your upcoming appointments',
      icon: Calendar,
      href: '/appointments',
      color: 'bg-purple-500'
    },
    {
      name: 'Lab Services',
      description: 'Book tests and view results',
      icon: FileText,
      href: '/lab',
      color: 'bg-teal-500'
    },
    {
      name: 'Health Packages',
      description: 'Comprehensive check-up packages',
      icon: Heart,
      href: '/mcu',
      color: 'bg-red-500'
    },
    {
      name: 'Medical History',
      description: 'Access your complete medical records',
      icon: FileText,
      href: '/history',
      color: 'bg-indigo-500'
    }
  ];

  const newsItems = [
    {
      title: 'New COVID-19 Safety Protocols',
      description: 'Updated safety measures for all patients and visitors',
      date: '2024-01-15',
      image: 'https://images.pexels.com/photos/3952241/pexels-photo-3952241.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Advanced Cardiac Care Center Opening',
      description: 'State-of-the-art cardiac treatment facility now available',
      date: '2024-01-10',
      image: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Free Health Screening Campaign',
      description: 'Join our community health screening program this month',
      date: '2024-01-08',
      image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Activity className="h-16 w-16 text-blue-200 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Welcome to Zafiro Hospital
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your health is our priority. Access world-class medical care with our comprehensive 
              healthcare services, expert doctors, and state-of-the-art facilities.
            </p>
            {isAuthenticated ? (
              <div className="text-lg text-blue-100 mb-6">
                Hello, <span className="font-semibold text-white">{user?.name}</span>! 
                Welcome back to your health dashboard.
              </div>
            ) : (
              <div className="space-x-4">
                <Link
                  to="/register"
                  className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-200 inline-block"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200 inline-block"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      {isAuthenticated && (
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
              <p className="text-lg text-gray-600">
                Access all your healthcare needs in one place
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Link
                  key={feature.name}
                  to={feature.href}
                  className="group bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
                >
                  <div className={`inline-flex p-3 rounded-lg ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* News & Updates Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest News & Updates</h2>
            <p className="text-lg text-gray-600">
              Stay informed about our latest developments and health tips
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <article key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <time className="text-sm text-gray-500 mb-2 block">
                    {new Date(item.date).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Contact & Info Section */}
      <div className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="space-y-2 text-gray-300">
                <p>📍 Jl. Kesehatan No. 123, Jakarta 12345</p>
                <p>📞 +62 21 1234 5678</p>
                <p>✉️ info@zafirohospital.com</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Operating Hours</h3>
              <div className="space-y-2 text-gray-300">
                <p>Emergency: 24/7</p>
                <p>Outpatient: 08:00 - 20:00</p>
                <p>Laboratory: 06:00 - 22:00</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Emergency</h3>
              <div className="space-y-2 text-gray-300">
                <p>🚨 Emergency Hotline</p>
                <p className="text-2xl font-bold text-red-400">119</p>
                <p>Available 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;