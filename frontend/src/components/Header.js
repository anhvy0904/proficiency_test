import React from 'react';

function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white text-2xl font-bold">S</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Sức Khỏe Vàng</h1>
            <p className="text-sm text-gray-500">Chăm sóc sức khỏe toàn diện</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">Ông Nguyễn Văn A</p>
            <p className="text-xs text-gray-500">75 tuổi</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 text-lg font-semibold">A</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
