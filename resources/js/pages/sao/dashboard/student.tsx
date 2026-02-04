import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { InfoCard } from '@/components/info-card';
import StatusBadge from '@/components/sao/status-badge';
import { 
  FileCheck, 
  Calendar, 
  Users, 
  FileText, 
  AlertCircle,
  ArrowRight,
  Bell,
  TrendingUp,
  Award,
  Megaphone,
  Clock
} from 'lucide-react';

interface StudentDashboardProps {
  stats: {
    clearances: number;
    concerns: number;
    documents: number;
    events: number;
  };
  recentAnnouncements: Array<{
    id: number;
    title: string;
    category: string;
    priority: string;
    published_at: string;
  }>;
  upcomingEvents: Array<{
    id: number;
    title: string;
    start_datetime: string;
    venue: string;
    type: string;
  }>;
  myClearances: Array<{
    id: number;
    semester: string;
    school_year: string;
    status: string;
  }>;
}

export default function StudentDashboard({ 
  stats, 
  recentAnnouncements, 
  upcomingEvents, 
  myClearances 
}: StudentDashboardProps) {
  return (
    <AppLayout>
      <Head title="Student Dashboard - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <PageHeader
            title="Student Affairs Dashboard"
            description="Manage your student activities, clearances, and events in one place"
            breadcrumbs={[
              { label: 'Home', href: '/dashboard' },
              { label: 'Student Affairs' }
            ]}
          />

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <InfoCard
              title="My Clearances"
              value={stats.clearances}
              icon={FileCheck}
              iconColor="text-blue-600"
              iconBg="bg-blue-100"
              trend={{ value: '12%', isPositive: true }}
              description="Active clearances"
            />
            <InfoCard
              title="Upcoming Events"
              value={stats.events}
              icon={Calendar}
              iconColor="text-green-600"
              iconBg="bg-green-100"
              trend={{ value: '5 this month', isPositive: true }}
              description="Registered events"
            />
            <InfoCard
              title="Pending Documents"
              value={stats.documents}
              icon={FileText}
              iconColor="text-orange-600"
              iconBg="bg-orange-100"
              description="Document requests"
            />
            <InfoCard
              title="My Concerns"
              value={stats.concerns}
              icon={AlertCircle}
              iconColor="text-red-600"
              iconBg="bg-red-100"
              description="Active tickets"
            />
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Quick Access</h2>
                <p className="text-sm text-gray-600 mt-1">Navigate to frequently used services</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                onClick={() => router.visit('/sao/clearances')}
                className="group relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-blue-200 hover:border-blue-400"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="bg-blue-600 text-white rounded-xl p-4 group-hover:bg-blue-700 transition-colors">
                    <FileCheck className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">Clearances</span>
                  <span className="text-xs text-gray-600">View & Track</span>
                </div>
              </button>
              
              <button
                onClick={() => router.visit('/sao/events')}
                className="group relative bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-green-200 hover:border-green-400"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="bg-green-600 text-white rounded-xl p-4 group-hover:bg-green-700 transition-colors">
                    <Calendar className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">Events</span>
                  <span className="text-xs text-gray-600">Register Now</span>
                </div>
              </button>
              
              <button
                onClick={() => router.visit('/sao/organizations')}
                className="group relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-purple-200 hover:border-purple-400"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="bg-purple-600 text-white rounded-xl p-4 group-hover:bg-purple-700 transition-colors">
                    <Award className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">Organizations</span>
                  <span className="text-xs text-gray-600">Join & Explore</span>
                </div>
              </button>
              
              <button
                onClick={() => router.visit('/sao/documents')}
                className="group relative bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-orange-200 hover:border-orange-400"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="bg-orange-600 text-white rounded-xl p-4 group-hover:bg-orange-700 transition-colors">
                    <FileText className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">Documents</span>
                  <span className="text-xs text-gray-600">Request & Track</span>
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Announcements */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <Megaphone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Latest Announcements</h3>
                    <p className="text-sm text-blue-100">Stay updated with SAO news</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {recentAnnouncements && recentAnnouncements.length > 0 ? (
                    recentAnnouncements.slice(0, 4).map((announcement) => (
                      <div 
                        key={announcement.id} 
                        className="group bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-r-xl p-4 hover:shadow-md hover:from-blue-100 hover:to-indigo-100 transition-all cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                              {announcement.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full font-medium">
                                {announcement.category}
                              </span>
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(announcement.published_at).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Bell className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-500">No announcements available</p>
                      <p className="text-xs text-gray-400 mt-1">Check back later for updates</p>
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => router.visit('/sao/announcements')}
                  className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  View All Announcements <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 via-green-700 to-emerald-600 px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Upcoming Events</h3>
                    <p className="text-sm text-green-100">Join exciting campus activities</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {upcomingEvents && upcomingEvents.length > 0 ? (
                    upcomingEvents.slice(0, 4).map((event) => (
                      <div 
                        key={event.id} 
                        onClick={() => router.visit(`/sao/events/${event.id}`)}
                        className="group flex items-start gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-green-400 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-r from-white to-green-50 hover:to-green-100"
                      >
                        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-3 flex-shrink-0 group-hover:from-green-600 group-hover:to-green-700 transition-all shadow-md">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                            {event.title}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                            <span className="font-medium">📍</span> {event.venue}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                              {new Date(event.start_datetime).toLocaleDateString()}
                            </span>
                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                              {event.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-500">No upcoming events</p>
                      <p className="text-xs text-gray-400 mt-1">New events will appear here</p>
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => router.visit('/sao/events')}
                  className="mt-6 w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  Browse All Events <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* My Clearances Section */}
          {myClearances && myClearances.length > 0 && (
            <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <FileCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">My Clearances</h3>
                    <p className="text-sm text-purple-100">Track your clearance progress</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {myClearances.map((clearance) => (
                    <div 
                      key={clearance.id}
                      onClick={() => router.visit(`/sao/clearances/${clearance.id}`)}
                      className="group p-5 rounded-xl border-2 border-gray-200 hover:border-purple-400 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-br from-white to-purple-50 hover:to-purple-100"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                          {clearance.semester}
                        </span>
                        <StatusBadge status={clearance.status} />
                      </div>
                      <h4 className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {clearance.school_year}
                      </h4>
                      <p className="text-xs text-gray-500 mt-2">Click to view details</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
