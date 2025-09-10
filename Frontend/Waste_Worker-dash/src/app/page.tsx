'use client';

import React from 'react';
import { useState } from 'react';
import { 
  Truck,
  LogOut
} from 'lucide-react';
import RouteAssignment from '../components/RouteAssignment';
import TaskList from '../components/TaskList';
import CollectionStats from '../components/CollectionStats';

interface WorkerData {
  name: string;
  id: string;
  role: string;
}

export default function WorkerDashboard() {
  const [worker] = useState<WorkerData>({
    name: 'John Doe',
    id: 'WW001',
    role: 'Waste Collection Worker'
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-green-600 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Truck className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">Waste Management System</h1>
              <p className="text-sm">Worker Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{worker.name}</p>
              <p className="text-sm">{worker.role}</p>
            </div>
            <button className="p-2 hover:bg-green-700 rounded-full">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RouteAssignment />
            <CollectionStats />
          </div>

          <TaskList />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8 py-4">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2025 Waste Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}