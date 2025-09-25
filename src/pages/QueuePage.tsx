import React, { useState, useEffect } from 'react';
import { Clock, Users, Activity, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';

interface QueueItem {
  id: string;
  patientName: string;
  service: string;
  position: number;
  status: 'waiting' | 'being-served' | 'completed';
  estimatedWaitTime: number;
  ticketNumber: string;
}

interface ServiceQueue {
  name: string;
  currentNumber: string;
  totalWaiting: number;
  averageWaitTime: number;
  status: 'active' | 'closed';
}

const QueuePage: React.FC = () => {
  const [currentQueue, setCurrentQueue] = useState<QueueItem[]>([]);
  const [services, setServices] = useState<ServiceQueue[]>([]);
  const [myTicket, setMyTicket] = useState<QueueItem | null>(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data initialization
  useEffect(() => {
    const mockServices: ServiceQueue[] = [
      { name: 'General Practice', currentNumber: 'A025', totalWaiting: 12, averageWaitTime: 15, status: 'active' },
      { name: 'Cardiology', currentNumber: 'B003', totalWaiting: 5, averageWaitTime: 25, status: 'active' },
      { name: 'Laboratory', currentNumber: 'C040', totalWaiting: 8, averageWaitTime: 10, status: 'active' },
      { name: 'Radiology', currentNumber: 'D012', totalWaiting: 3, averageWaitTime: 20, status: 'active' },
      { name: 'Emergency', currentNumber: 'E001', totalWaiting: 2, averageWaitTime: 5, status: 'active' },
      { name: 'Pediatrics', currentNumber: 'P008', totalWaiting: 0, averageWaitTime: 0, status: 'closed' }
    ];

    const mockQueue: QueueItem[] = [
      { id: '1', patientName: 'John D.', service: 'General Practice', position: 3, status: 'waiting', estimatedWaitTime: 45, ticketNumber: 'A028' },
      { id: '2', patientName: 'Current', service: 'General Practice', position: 0, status: 'being-served', estimatedWaitTime: 0, ticketNumber: 'A025' },
      { id: '3', patientName: 'Sarah M.', service: 'Cardiology', position: 1, status: 'waiting', estimatedWaitTime: 25, ticketNumber: 'B004' },
    ];

    const mockMyTicket: QueueItem = {
      id: '1',
      patientName: 'John D.',
      service: 'General Practice',
      position: 3,
      status: 'waiting',
      estimatedWaitTime: 45,
      ticketNumber: 'A028'
    };

    setServices(mockServices);
    setCurrentQueue(mockQueue);
    setMyTicket(mockMyTicket);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate queue updates
      setMyTicket(prev => {
        if (prev && prev.position > 0) {
          return {
            ...prev,
            position: Math.max(0, prev.position - Math.floor(Math.random() * 2)),
            estimatedWaitTime: Math.max(0, prev.estimatedWaitTime - Math.floor(Math.random() * 5) - 2)
          };
        }
        return prev;
      });

      setServices(prev => prev.map(service => ({
        ...service,
        totalWaiting: Math.max(0, service.totalWaiting - Math.floor(Math.random() * 2))
      })));

      setLastUpdated(new Date());
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'text-yellow-600 bg-yellow-100';
      case 'being-served': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting': return <Clock className="h-4 w-4" />;
      case 'being-served': return <Activity className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        new Notification('Zafiro Hospital', {
          body: 'Notifications enabled! You\'ll be alerted when your turn approaches.',
          icon: '/vite.svg'
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Live Queue Monitor</h1>
              <p className="text-gray-600 mt-2">
                Real-time queue status across all hospital services
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Last updated: {lastUpdated.toLocaleTimeString('id-ID')}
              </div>
              <button
                onClick={requestNotificationPermission}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <AlertCircle className="h-4 w-4" />
                <span>Enable Notifications</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Ticket */}
          {myTicket && (
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Activity className="h-6 w-6 mr-2" />
                  My Queue Status
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-3xl font-bold mb-1">{myTicket.ticketNumber}</div>
                    <div className="text-blue-100">Ticket Number</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{myTicket.position}</div>
                      <div className="text-blue-100 text-sm">People Ahead</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{myTicket.estimatedWaitTime}m</div>
                      <div className="text-blue-100 text-sm">Est. Wait</div>
                    </div>
                  </div>
                  
                  <div className="border-t border-white/20 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-100">Service:</span>
                      <span className="font-semibold">{myTicket.service}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-blue-100">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(myTicket.status)}`}>
                        {getStatusIcon(myTicket.status)}
                        <span className="capitalize">{myTicket.status.replace('-', ' ')}</span>
                      </span>
                    </div>
                  </div>
                  
                  {myTicket.position <= 2 && myTicket.position > 0 && (
                    <div className="bg-yellow-500 text-yellow-900 px-4 py-2 rounded-lg font-medium text-center animate-pulse">
                      🔔 Your turn is coming soon! Please stay nearby.
                    </div>
                  )}
                  
                  {myTicket.position === 0 && (
                    <div className="bg-green-500 text-green-900 px-4 py-2 rounded-lg font-medium text-center animate-pulse">
                      🎯 It's your turn! Please proceed to the service counter.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Services Overview */}
          <div className={myTicket ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Users className="h-6 w-6 mr-2 text-blue-600" />
                  All Services Queue Status
                </h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {services.map((service, index) => (
                  <div key={index} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${service.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          <p className="text-sm text-gray-500">
                            {service.status === 'active' ? 'Currently serving' : 'Closed'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900">{service.currentNumber}</div>
                          <div className="text-xs text-gray-500">Now Serving</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{service.totalWaiting}</div>
                          <div className="text-xs text-gray-500">Waiting</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{service.averageWaitTime}m</div>
                          <div className="text-xs text-gray-500">Avg Wait</div>
                        </div>
                        
                        <div className="text-center">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            service.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {service.status === 'active' ? 'Open' : 'Closed'}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, (service.totalWaiting / 20) * 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Auto-refresh Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <RefreshCw className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-blue-800">
              Queue status updates automatically every 15 seconds. Enable notifications to get alerted when your turn approaches.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueuePage;