import React from 'react';

function MentalPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-3xl mr-3">🧠</span>
          Tinh thần
        </h2>
        <p className="text-gray-600 text-lg">
          Trang theo dõi sức khỏe tinh thần và tâm lý của Ông. Tính năng đang được phát triển...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
          <h3 className="text-xl font-bold text-yellow-800 mb-3">Tâm trạng hôm nay</h3>
          <div className="flex items-center space-x-3">
            <span className="text-5xl">😊</span>
            <div>
              <p className="text-2xl font-bold text-yellow-700">Vui vẻ</p>
              <p className="text-sm text-yellow-600">Tâm trạng tích cực</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 border border-indigo-200">
          <h3 className="text-xl font-bold text-indigo-800 mb-3">Giấc ngủ</h3>
          <div className="flex items-center space-x-3">
            <span className="text-5xl">😴</span>
            <div>
              <p className="text-2xl font-bold text-indigo-700">7.5 giờ</p>
              <p className="text-sm text-indigo-600">Chất lượng tốt</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-6 border border-pink-200">
          <h3 className="text-xl font-bold text-pink-800 mb-3">Hoạt động xã hội</h3>
          <div className="flex items-center space-x-3">
            <span className="text-5xl">👥</span>
            <div>
              <p className="text-2xl font-bold text-pink-700">Tích cực</p>
              <p className="text-sm text-pink-600">Gặp gỡ bạn bè thường xuyên</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 border border-teal-200">
          <h3 className="text-xl font-bold text-teal-800 mb-3">Thư giãn</h3>
          <div className="flex items-center space-x-3">
            <span className="text-5xl">🧘</span>
            <div>
              <p className="text-2xl font-bold text-teal-700">30 phút/ngày</p>
              <p className="text-sm text-teal-600">Thiền và yoga</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MentalPage;
