import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { FilterBar } from '@/components/filter-bar';
import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, Clock, Plus, Filter } from 'lucide-react';
import { useState } from 'react';

interface Event {
  id: number;
  title: string;
  description: string;
  type: string;
  venue: string;
  start_datetime: string;
  end_datetime: string;
  status: string;
  max_participants: number | null;
  current_participants: number;
  created_at: string;
}

interface EventsIndexProps {
  events: {
    data: Event[];
    links: any[];
  };
}

export default function EventsIndex({ events }: EventsIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredData = events.data.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || event.type === filterType;
    return matchesSearch && matchesType;
  });

  const eventTypes = ['all', 'seminar', 'workshop', 'competition', 'cultural', 'sports', 'social'];

  return (
    <AppLayout>
      <Head title="Campus Events - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Campus Events"
            description="Discover and register for exciting campus activities and events"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Events' }
            ]}
            actions={
              <Button
                onClick={() => router.visit('/sao/events/create')}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            }
          />

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 rounded-lg p-3">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Events</p>
                  <p className="text-2xl font-bold text-gray-900">{events.data.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Upcoming</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {events.data.filter(e => e.status === 'upcoming').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 rounded-lg p-3">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Participants</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {events.data.reduce((sum, e) => sum + e.current_participants, 0)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 rounded-lg p-3">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {events.data.filter(e => {
                      const eventDate = new Date(e.start_datetime);
                      const now = new Date();
                      return eventDate.getMonth() === now.getMonth();
                    }).length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search events by title or venue..."
            filters={
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {eventTypes.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            }
          />

          {/* Events Grid */}
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No events found</h3>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map((event) => (
                <div
                  key={event.id}
                  onClick={() => router.visit(`/sao/events/${event.id}`)}
                  className="group bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-green-300 overflow-hidden cursor-pointer transition-all transform hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Event Header */}
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-semibold bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full">
                        {event.type.toUpperCase()}
                      </span>
                      <StatusBadge status={event.status} />
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-green-50 transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                  </div>

                  {/* Event Body */}
                  <div className="p-6 space-y-4">
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-3 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">
                            {new Date(event.start_datetime).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(event.start_datetime).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="bg-purple-100 rounded-lg p-2">
                          <MapPin className="w-4 h-4 text-purple-600" />
                        </div>
                        <p className="font-medium text-gray-900">{event.venue}</p>
                      </div>

                      {event.max_participants && (
                        <div className="flex items-center gap-3 text-sm">
                          <div className="bg-orange-100 rounded-lg p-2">
                            <Users className="w-4 h-4 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-gray-600 font-medium">
                                {event.current_participants} / {event.max_participants} participants
                              </span>
                              <span className="text-xs text-gray-500">
                                {Math.round((event.current_participants / event.max_participants) * 100)}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all"
                                style={{ width: `${(event.current_participants / event.max_participants) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <button className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md group-hover:shadow-lg">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
