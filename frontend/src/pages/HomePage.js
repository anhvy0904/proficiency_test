import React, { useState, useEffect } from 'react';

function HomePage() {
  const [healthData, setHealthData] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [healthRes, remindersRes, notificationsRes] = await Promise.all([
        fetch('http://localhost:3001/api/health/status'),
        fetch('http://localhost:3001/api/reminders'),
        fetch('http://localhost:3001/api/notifications'),
      ]);

      const healthData = await healthRes.json();
      const remindersData = await remindersRes.json();
      const notificationsData = await notificationsRes.json();

      setHealthData(healthData);
      setReminders(remindersData);
      setNotifications(notificationsData);
      setLoading(false);
    } catch (error) {
      console.error('Lỗi khi tải dữ liệu:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-gray-600">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Lời chào */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-2">{healthData?.greeting || 'Xin chào Ông'}</h2>
        <p className="text-blue-100 text-lg">Chúc Ông một ngày tốt lành và khỏe mạnh!</p>
      </div>

      {/* Bảng theo dõi sức khỏe */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-2xl mr-2">📊</span>
          Bảng theo dõi sức khỏe
        </h3>
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
          <p className="text-lg text-gray-800 mb-3">
            <span className="font-semibold">{healthData?.status || 'Hôm nay Ông có vẻ tốt'}</span>
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-3xl">❤️</span>
            <div>
              <p className="text-2xl font-bold text-red-600">
                {healthData?.heartRate || 80} <span className="text-base font-normal text-gray-600">{healthData?.heartRateUnit || 'nhịp/phút'}</span>
              </p>
              <p className="text-sm text-gray-500">Nhịp tim bình thường</p>
            </div>
          </div>
        </div>
      </div>

      {/* Nhắc nhở */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-2xl mr-2">🔔</span>
          Nhắc nhở hôm nay
        </h3>
        <div className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                reminder.completed
                  ? 'bg-gray-50 border-gray-300'
                  : 'bg-yellow-50 border-yellow-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  reminder.completed ? 'bg-green-500' : 'bg-yellow-500'
                }`}>
                  {reminder.completed ? (
                    <span className="text-white text-sm">✓</span>
                  ) : (
                    <span className="text-white text-sm">!</span>
                  )}
                </div>
                <div>
                  <p className={`font-semibold text-lg ${
                    reminder.completed ? 'text-gray-500 line-through' : 'text-gray-800'
                  }`}>
                    {reminder.title}
                  </p>
                  <p className="text-sm text-gray-600">{reminder.description}</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-500">{reminder.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Thông báo */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-2xl mr-2">📢</span>
          Thông báo
        </h3>
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg border ${
                notification.read
                  ? 'bg-gray-50 border-gray-200'
                  : 'bg-blue-50 border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className={`font-semibold text-lg mb-1 ${
                    notification.read ? 'text-gray-600' : 'text-gray-800'
                  }`}>
                    {notification.title}
                  </p>
                  <p className="text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="w-3 h-3 bg-blue-500 rounded-full ml-3 mt-1"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
