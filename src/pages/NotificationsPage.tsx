import React, { useState } from 'react';
import { Bell, Calendar, FileText, Pill, AlertCircle, CheckCircle, Clock, Trash2, BookMarkedIcon as MarkAsRead, Filter } from 'lucide-react';

interface Notification {
  id: string;
  type: 'appointment' | 'lab-result' | 'medication' | 'system' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
}

const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'appointment',
      title: 'Upcoming Appointment Reminder',
      message: 'You have an appointment with Dr. Sarah Johnson tomorrow at 2:30 PM',
      timestamp: '2024-01-24T10:30:00Z',
      isRead: false,
      priority: 'high',
      actionUrl: '/appointments/details/1'
    },
    {
      id: '2',
      type: 'lab-result',
      title: 'Lab Results Available',
      message: 'Your Lipid Profile test results are now available for download',
      timestamp: '2024-01-23T14:15:00Z',
      isRead: false,
      priority: 'medium',
      actionUrl: '/records/preview/2'
    },
    {
      id: '3',
      type: 'medication',
      title: 'Medication Reminder',
      message: 'Time to take your prescribed cardiac medication',
      timestamp: '2024-01-23T08:00:00Z',
      isRead: true,
      priority: 'high'
    },
    {
      id: '4',
      type: 'system',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
      timestamp: '2024-01-22T16:45:00Z',
      isRead: true,
      priority: 'low'
    },
    {
      id: '5',
      type: 'reminder',
      title: 'Annual Check-up Due',
      message: 'It\'s time for your annual health screening. Book your appointment today.',
      timestamp: '2024-01-22T09:00:00Z',
      isRead: false,
      priority: 'medium',
      actionUrl: '/mcu'
    },
    {
      id: '6',
      type: 'appointment',
      title: 'Appointment Confirmed',
      message: 'Your appointment with Dr. Michael Chen has been confirmed for January 30th',
      timestamp: '2024-01-21T11:20:00Z',
      isRead: true,
      priority: 'medium',
      actionUrl: '/appointments/details/2'
    },
    {
      id: '7',
      type: 'lab-result',
      title: 'Test Results Ready',
      message: 'Your Complete Blood Count results are ready for review',
      timestamp: '2024-01-20T13:30:00Z',
      isRead: true,
      priority: 'medium',
      actionUrl: '/records/preview/5'
    },
    {
      id: '8',
      type: 'system',
      title: 'Security Alert',
      message: 'New login detected from a different device. If this wasn\'t you, please secure your account.',
      timestamp: '2024-01-19T20:15:00Z',
      isRead: false,
      priority: 'high'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'appointment' | 'lab-result' | 'medication' | 'system' | 'reminder'>('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment': return <Calendar className="h-5 w-5" />;
      case 'lab-result': return <FileText className="h-5 w-5" />;
      case 'medication': return <Pill className="h-5 w-5" />;
      case 'system': return <AlertCircle className="h-5 w-5" />;
      case 'reminder': return <Clock className="h-5 w-5" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === 'high') {
      return 'text-red-600 bg-red-100';
    }
    switch (type) {
      case 'appointment': return 'text-blue-600 bg-blue-100';
      case 'lab-result': return 'text-green-600 bg-green-100';
      case 'medication': return 'text-orange-600 bg-orange-100';
      case 'system': return 'text-purple-600 bg-purple-100';
      case 'reminder': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-300';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) {
        return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
      } else {
        return date.toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
      }
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, isRead: true } : notification
      )
    );
  };

  const markAsUnread = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, isRead: false } : notification
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const clearAllNotifications = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-2">
              Stay updated with your appointments, results, and important updates
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center px-4 py-2 text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </button>
            )}
            <button
              onClick={clearAllNotifications}
              className="flex items-center px-4 py-2 text-red-600 hover:text-red-700 transition-colors duration-200"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Bell className="h-6 w-6 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-lg font-semibold text-gray-900">{notifications.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="ml-3">
                <p className="text-sm text-gray-600">Unread</p>
                <p className="text-lg font-semibold text-gray-900">{unreadCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <AlertCircle className="h-6 w-6 text-red-600" />
              <div className="ml-3">
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-lg font-semibold text-gray-900">
                  {notifications.filter(n => n.priority === 'high').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Calendar className="h-6 w-6 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm text-gray-600">Appointments</p>
                <p className="text-lg font-semibold text-gray-900">
                  {notifications.filter(n => n.type === 'appointment').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex items-center space-x-2 overflow-x-auto">
            <Filter className="h-5 w-5 text-gray-400 flex-shrink-0" />
            {[
              { key: 'all', label: 'All', count: notifications.length },
              { key: 'unread', label: 'Unread', count: unreadCount },
              { key: 'appointment', label: 'Appointments', count: notifications.filter(n => n.type === 'appointment').length },
              { key: 'lab-result', label: 'Lab Results', count: notifications.filter(n => n.type === 'lab-result').length },
              { key: 'medication', label: 'Medication', count: notifications.filter(n => n.type === 'medication').length },
              { key: 'reminder', label: 'Reminders', count: notifications.filter(n => n.type === 'reminder').length },
              { key: 'system', label: 'System', count: notifications.filter(n => n.type === 'system').length }
            ].map((filterOption) => (
              <button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key as any)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === filterOption.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterOption.label} ({filterOption.count})
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? "You don't have any notifications yet."
                  : `No ${filter.replace('-', ' ')} notifications found.`
                }
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-6 hover:bg-gray-50 transition-colors duration-200 border-l-4 ${getPriorityColor(notification.priority)} ${
                    !notification.isRead ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className={`p-2 rounded-lg ${getNotificationColor(notification.type, notification.priority)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className={`text-lg font-semibold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                            {notification.title}
                          </h3>
                          <div className="flex items-center space-x-2">
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                            <span className="text-sm text-gray-500">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                          </div>
                        </div>
                        <p className={`mb-3 ${!notification.isRead ? 'text-gray-800' : 'text-gray-600'}`}>
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              notification.priority === 'high' 
                                ? 'bg-red-100 text-red-800'
                                : notification.priority === 'medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {notification.priority} priority
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full capitalize">
                              {notification.type.replace('-', ' ')}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            {notification.actionUrl && (
                              <a
                                href={notification.actionUrl}
                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                              >
                                View Details
                              </a>
                            )}
                            <button
                              onClick={() => notification.isRead ? markAsUnread(notification.id) : markAsRead(notification.id)}
                              className="text-gray-400 hover:text-gray-600 p-1"
                              title={notification.isRead ? 'Mark as unread' : 'Mark as read'}
                            >
                              <MarkAsRead className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="text-gray-400 hover:text-red-600 p-1"
                              title="Delete notification"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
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

export default NotificationsPage;