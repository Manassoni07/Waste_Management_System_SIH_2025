import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  participants: number;
  description: string;
}

const CommunityEvents = () => {
  const events: Event[] = [
    {
      id: 1,
      title: "Beach Cleanup Drive",
      date: "2025-09-15",
      location: "Marina Beach",
      participants: 45,
      description: "Join us for our monthly beach cleanup initiative to preserve marine life."
    },
    {
      id: 2,
      title: "Park Restoration Project",
      date: "2025-09-20",
      location: "City Central Park",
      participants: 30,
      description: "Help us restore and clean our community park."
    },
    {
      id: 3,
      title: "River Bank Cleaning",
      date: "2025-09-25",
      location: "Riverside Area",
      participants: 60,
      description: "Community effort to clean and protect our river ecosystem."
    }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Community Events</h2>
      <div className="grid gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-xl shadow-md p-6 border border-green-100">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <Users className="w-4 h-4 mr-2" />
                  <span>{event.participants} participants</span>
                </div>
                <p className="text-gray-600">{event.description}</p>
              </div>
            </div>
            <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors duration-200">
              Join Event
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityEvents;
