// app/components/CollectionStats.tsx
'use client';

import { useState } from 'react';
import { Scale, Recycle, Box } from 'lucide-react';

// Interface renamed to avoid conflict with component name
interface CollectionStatsData {
  date: string;
  totalWeight: number;
  recyclables: number;
  nonRecyclables: number;
}

export default function CollectionStats() {
  const [stats] = useState<CollectionStatsData>({
    date: new Date().toLocaleDateString(),
    totalWeight: 450,
    recyclables: 180,
    nonRecyclables: 270
  });

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Collection Statistics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Scale className="w-5 h-5 text-blue-500 mr-2" />
            <h3 className="font-medium">Total Weight</h3>
          </div>
          <p className="text-2xl font-bold text-blue-600">{stats.totalWeight} kg</p>
        </div>

        <div className="p-4 bg-green-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Recycle className="w-5 h-5 text-green-500 mr-2" />
            <h3 className="font-medium">Recyclables</h3>
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.recyclables} kg</p>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Box className="w-5 h-5 text-orange-500 mr-2" />
            <h3 className="font-medium">Non-Recyclables</h3>
          </div>
          <p className="text-2xl font-bold text-orange-600">{stats.nonRecyclables} kg</p>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-500 text-right">
        Last updated: {stats.date}
      </div>
    </div>
  );
}