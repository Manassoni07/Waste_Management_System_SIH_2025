// app/components/RouteAssignment.tsx
'use client';

import { useState } from 'react';
import { MapPin, Clock, Calendar } from 'lucide-react';

interface RouteData {
  routeId: string;
  area: string;
  schedule: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  households: number;
}

export default function RouteAssignment() {
  const [routeData] = useState<RouteData>({
    routeId: 'R-001',
    area: 'Sector 12, Block A-D',
    schedule: '9:00 AM - 12:00 PM',
    status: 'Pending',
    households: 45
  });

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Today's Route</h2>
        <span className={`px-3 py-1 rounded-full text-sm ${
          routeData.status === 'Completed' ? 'bg-green-100 text-green-800' :
          routeData.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {routeData.status}
        </span>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center">
          <MapPin className="w-5 h-5 text-gray-500 mr-2" />
          <span>Area: {routeData.area}</span>
        </div>
        <div className="flex items-center">
          <Clock className="w-5 h-5 text-gray-500 mr-2" />
          <span>Schedule: {routeData.schedule}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="w-5 h-5 text-gray-500 mr-2" />
          <span>Households: {routeData.households}</span>
        </div>
      </div>

      <button 
        className="mt-4 w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors"
        onClick={() => console.log('Update status')}
      >
        Update Status
      </button>
    </div>
  );
}