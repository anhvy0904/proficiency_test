import React from 'react';

function Sidebar({ currentPage, setCurrentPage }) {
  const menuItems = [
    { id: 'home', label: 'Trang chủ', icon: '🏠' },
    { id: 'health', label: 'Sức khỏe', icon: '❤️' },
    { id: 'mental', label: 'Tinh thần', icon: '🧠' },
    { id: 'utilities', label: 'Tiện ích', icon: '⚙️' },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg border-r border-gray-200">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              currentPage === item.id
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium text-lg">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
