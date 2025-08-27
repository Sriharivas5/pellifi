import React from 'react'
import { MoreHorizontal, Plus, Bell } from 'lucide-react';

const Navbar = () => {
  return (
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">Pages / Dashboard Overview</div>
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-gray-400" />
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
              alt="Profile" 
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </div>
)
}

export default Navbar