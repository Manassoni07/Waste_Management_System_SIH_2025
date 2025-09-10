import React from 'react';
import { Award, Star } from 'lucide-react';

interface Badge {
  id: number;
  name: string;
  description: string;
  level: 'bronze' | 'silver' | 'gold';
  earned: boolean;
  progress: number;
}

const Badges = () => {
  const badges: Badge[] = [
    {
      id: 1,
      name: "Waste Warrior",
      description: "Contributed to 10 community cleanup events",
      level: 'gold',
      earned: true,
      progress: 100
    },
    {
      id: 2,
      name: "Recycling Champion",
      description: "Recycled over 100kg of waste",
      level: 'silver',
      earned: true,
      progress: 100
    },
    {
      id: 3,
      name: "Green Innovator",
      description: "Completed all training modules",
      level: 'bronze',
      earned: false,
      progress: 75
    },
    {
      id: 4,
      name: "Community Leader",
      description: "Organized 5 community events",
      level: 'gold',
      earned: false,
      progress: 40
    }
  ];

  const getBadgeColor = (level: string) => {
    switch (level) {
      case 'gold':
        return 'bg-yellow-400';
      case 'silver':
        return 'bg-gray-400';
      case 'bronze':
        return 'bg-orange-400';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Badges Earned</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {badges.map((badge) => (
          <div key={badge.id} className="bg-white rounded-xl shadow-md p-6 border border-green-100">
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-full ${getBadgeColor(badge.level)}`}>
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">{badge.name}</h3>
                  {badge.earned && (
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-2">{badge.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                  <div 
                    className={`h-2.5 rounded-full ${getBadgeColor(badge.level)}`}
                    style={{ width: `${badge.progress}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500">{badge.progress}% Complete</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;
