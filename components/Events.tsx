import React, { useState } from 'react';
import { MOCK_EVENTS } from '../constants';
import { Calendar, MapPin, Users, Plus, Search, Filter } from 'lucide-react';
import { UserRole, Event } from '../types';

interface EventsProps {
  userRole: UserRole;
}

export const Events: React.FC<EventsProps> = ({ userRole }) => {
  const [filter, setFilter] = useState<'ALL' | 'ACADEMIC' | 'SPORTS' | 'CULTURAL'>('ALL');
  
  const filteredEvents = MOCK_EVENTS.filter(e => filter === 'ALL' || e.type === filter);

  const EventCard: React.FC<{ event: Event }> = ({ event }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600 p-6 relative">
        <div className="absolute top-4 right-4">
          <span className="px-2 py-1 text-xs font-bold text-white bg-white/20 backdrop-blur-sm rounded-full">
            {event.type}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white mt-8">{event.title}</h3>
      </div>
      <div className="p-6">
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{event.description}</p>
        
        <div className="space-y-3 text-sm text-slate-500">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-blue-500" />
            {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </div>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-red-500" />
            {event.location}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-2 text-green-500" />
            {event.attendees} Registered
          </div>
        </div>

        <div className="mt-6 flex space-x-3">
          <button className="flex-1 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
            View Details
          </button>
          <button className="flex-1 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
            Register
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Campus Events</h1>
          <p className="text-slate-500">Discover and join academic and cultural activities.</p>
        </div>
        {userRole === UserRole.ADMIN && (
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" />
            Create Event
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search events..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Filter className="w-5 h-5 text-gray-400 mr-2" />
          {['ALL', 'ACADEMIC', 'SPORTS', 'CULTURAL'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === type 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};