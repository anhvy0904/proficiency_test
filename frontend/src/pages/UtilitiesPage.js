import React from 'react';

function UtilitiesPage() {
  const utilities = [
    { id: 1, title: 'Đặt lịch khám', icon: '📅', description: 'Đặt lịch hẹn với bác sĩ' },
    { id: 2, title: 'Thuốc của tôi', icon: '💊', description: 'Quản lý thuốc và liều lượng' },
    { id: 3, title: 'Liên hệ khẩn cấp', icon: '🚨', description: 'Danh bạ khẩn cấp' },
    { id: 4, title: 'Lịch sử khám', icon: '📋', description: 'Xem lịch sử khám bệnh' },
    { id: 5, title: 'Tài liệu sức khỏe', icon: '📄', description: 'Lưu trữ hồ sơ y tế' },
    { id: 6, title: 'Cài đặt', icon: '⚙️', description: 'Cài đặt ứng dụng' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-3xl mr-3">⚙️</span>
          Tiện ích
        </h2>
        <p className="text-gray-600 text-lg">
          Các công cụ và tiện ích hỗ trợ chăm sóc sức khỏe của Ông.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {utilities.map((utility) => (
          <button
            key={utility.id}
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-200 text-left"
          >
            <div className="flex items-start space-x-4">
              <span className="text-5xl">{utility.icon}</span>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{utility.title}</h3>
                <p className="text-gray-600">{utility.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default UtilitiesPage;
