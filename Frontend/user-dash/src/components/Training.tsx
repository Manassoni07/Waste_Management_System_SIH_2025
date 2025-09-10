import React from 'react';
import { BookOpen, Check, Award } from 'lucide-react';

interface Module {
  id: number;
  title: string;
  description: string;
  duration: string;
  progress: number;
}

const Training = () => {
  const modules: Module[] = [
    {
      id: 1,
      title: "Waste Segregation Basics",
      description: "Learn the fundamentals of waste segregation and its importance",
      duration: "45 mins",
      progress: 100
    },
    {
      id: 2,
      title: "Composting Techniques",
      description: "Master the art of composting and create valuable resources from waste",
      duration: "60 mins",
      progress: 75
    },
    {
      id: 3,
      title: "Recycling Best Practices",
      description: "Understand different recycling methods and their implementation",
      duration: "50 mins",
      progress: 30
    },
    {
      id: 4,
      title: "Sustainable Living",
      description: "Discover ways to reduce waste and live more sustainably",
      duration: "55 mins",
      progress: 0
    }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Training Modules</h2>
      <div className="grid gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-xl shadow-md p-6 border border-green-100">
            <div className="flex justify-between items-start">
              <div className="flex-grow">
                <div className="flex items-center mb-2">
                  <BookOpen className="w-5 h-5 text-green-600 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-800">{module.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <div className="flex items-center text-gray-600 mb-4">
                  <span className="mr-4">Duration: {module.duration}</span>
                  {module.progress === 100 && (
                    <span className="flex items-center text-green-600">
                      <Check className="w-4 h-4 mr-1" /> Completed
                    </span>
                  )}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-green-600 h-2.5 rounded-full" 
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <button 
              className={`mt-4 w-full py-2 px-4 rounded-lg transition-colors duration-200 
                ${module.progress === 100 
                  ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                  : 'bg-green-500 hover:bg-green-600 text-white'}`}
              disabled={module.progress === 100}
            >
              {module.progress === 100 ? 'Completed' : 'Continue Learning'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Training;
