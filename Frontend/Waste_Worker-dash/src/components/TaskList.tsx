'use client';

import { useState } from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Task {
  id: string;
  address: string;
  type: 'Collection' | 'Special Pickup' | 'Maintenance';
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
}

export default function TaskList() {
  const [tasks] = useState<Task[]>([
    {
      id: 'T001',
      address: '123 Green Street, Block B',
      type: 'Collection',
      status: 'Pending',
      priority: 'High'
    },
    {
      id: 'T002',
      address: '456 Park Avenue, Block C',
      type: 'Special Pickup',
      status: 'In Progress',
      priority: 'Medium'
    },
    {
      id: 'T003',
      address: '789 Main Road, Block A',
      type: 'Collection',
      status: 'Completed',
      priority: 'Low'
    }
  ]);

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'In Progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'Pending':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'High':
        return 'text-red-500';
      case 'Medium':
        return 'text-yellow-500';
      case 'Low':
        return 'text-green-500';
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Task List</h2>
      
      <div className="space-y-4">
        {tasks.map((task) => (
          <div 
            key={task.id}
            className="p-4 border rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{task.type}</span>
              <span className={`text-sm ${getPriorityColor(task.priority)}`}>
                {task.priority} Priority
              </span>
            </div>
            
            <p className="text-gray-600 mb-2">{task.address}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {getStatusIcon(task.status)}
                <span className="ml-2 text-sm text-gray-500">{task.status}</span>
              </div>
              <button 
                className="text-sm text-blue-500 hover:text-blue-700"
                onClick={() => console.log('Update task', task.id)}
              >
                Update Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
