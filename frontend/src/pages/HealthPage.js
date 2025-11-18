import React from 'react';

function HealthPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-3xl mr-3">❤️</span>
          Sức khỏe
        </h2>
        <p className="text-gray-600 text-lg">
          Trang theo dõi chi tiết về sức khỏe của Ông. Tính năng đang được phát triển...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
          <h3 className="text-xl font-bold text-red-800 mb-2">Huyết áp</h3>
          <p className="text-3xl font-bold text-red-600">120/80</p>
          <p className="text-sm text-red-700 mt-2">mmHg - Bình thường</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-2">Đường huyết</h3>
          <p className="text-3xl font-bold text-blue-600">95</p>
          <p className="text-sm text-blue-700 mt-2">mg/dL - Bình thường</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <h3 className="text-xl font-bold text-green-800 mb-2">Cân nặng</h3>
          <p className="text-3xl font-bold text-green-600">68</p>
          <p className="text-sm text-green-700 mt-2">kg - Ổn định</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <h3 className="text-xl font-bold text-purple-800 mb-2">Nhiệt độ</h3>
          <p className="text-3xl font-bold text-purple-600">36.5</p>
          <p className="text-sm text-purple-700 mt-2">°C - Bình thường</p>
        </div>
      </div>
    </div>
  );
}

export default HealthPage;
