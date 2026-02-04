import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { FilterBar } from '@/components/filter-bar';
import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { Award, Users, Calendar, Plus, Crown, Shield, Target, Trophy } from 'lucide-react';
import { useState } from 'react';

interface Organization {
  id: number;
  name: string;
  description: string;
  type: string;
  status: string;
  members_count: number;
  adviser: { id: number; name: string } | null;
  accreditation_date: string | null;
  created_at: string;
}

interface OrganizationsIndexProps {
  organizations: {
    data: Organization[];
    links: any[];
  };
}

export default function OrganizationsIndex({ organizations }: OrganizationsIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredData = organizations.data.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (org.description && org.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === 'all' || org.type === filterType;
    return matchesSearch && matchesType;
  });

  const orgTypes = ['all', 'academic', 'cultural', 'sports', 'special_interest', 'service'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'academic': return Target;
      case 'cultural': return Award;
      case 'sports': return Trophy;
      case 'service': return Shield;
      default: return Users;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'academic': return { bg: 'from-blue-500 to-blue-600', light: 'bg-blue-100', text: 'text-blue-600' };
      case 'cultural': return { bg: 'from-purple-500 to-purple-600', light: 'bg-purple-100', text: 'text-purple-600' };
      case 'sports': return { bg: 'from-green-500 to-green-600', light: 'bg-green-100', text: 'text-green-600' };
      case 'service': return { bg: 'from-orange-500 to-orange-600', light: 'bg-orange-100', text: 'text-orange-600' };
      default: return { bg: 'from-gray-500 to-gray-600', light: 'bg-gray-100', text: 'text-gray-600' };
    }
  };

  return (
    <AppLayout>
      <Head title="Student Organizations - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Student Organizations"
            description="Explore and join student organizations to enhance your campus experience"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Organizations' }
            ]}
            actions={
              <Button
                onClick={() => router.visit('/sao/organizations/create')}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Register Organization
              </Button>
            }
          />

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 rounded-lg p-3">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Orgs</p>
                  <p className="text-2xl font-bold text-gray-900">{organizations.data.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 rounded-lg p-3">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Accredited</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {organizations.data.filter(o => o.status === 'accredited').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Members</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {organizations.data.reduce((sum, org) => sum + org.members_count, 0)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 rounded-lg p-3">
                  <Crown className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Categories</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Set(organizations.data.map(o => o.type)).size}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search organizations by name or description..."
            filters={
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                {orgTypes.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </option>
                ))}
              </select>
            }
          />

          {/* Organizations Grid */}
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No organizations found</h3>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map((org) => {
                const TypeIcon = getTypeIcon(org.type);
                const colors = getTypeColor(org.type);
                
                return (
                  <div
                    key={org.id}
                    onClick={() => router.visit(`/sao/organizations/${org.id}`)}
                    className="group bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-purple-300 overflow-hidden cursor-pointer transition-all transform hover:-translate-y-2 hover:shadow-2xl"
                  >
                    {/* Organization Header */}
                    <div className={`bg-gradient-to-r ${colors.bg} p-6 text-white relative overflow-hidden`}>
                      <div className="absolute top-0 right-0 opacity-10 transform translate-x-4 -translate-y-4">
                        <TypeIcon className="w-32 h-32" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`${colors.light} ${colors.text} rounded-lg p-2`}>
                            <TypeIcon className="w-5 h-5" />
                          </div>
                          <StatusBadge status={org.status} />
                        </div>
                        <h3 className="text-xl font-bold group-hover:text-white/90 transition-colors line-clamp-2">
                          {org.name}
                        </h3>
                        <span className="text-xs bg-white/30 backdrop-blur-sm px-2 py-1 rounded-full inline-block mt-2">
                          {org.type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </span>
                      </div>
                    </div>

                    {/* Organization Body */}
                    <div className="p-6 space-y-4">
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {org.description || 'No description available'}
                      </p>

                      {/* Organization Stats */}
                      <div className="space-y-3 pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm">
                            <div className={`${colors.light} rounded-lg p-2`}>
                              <Users className={`w-4 h-4 ${colors.text}`} />
                            </div>
                            <span className="text-gray-600">Members</span>
                          </div>
                          <span className="font-bold text-gray-900">{org.members_count}</span>
                        </div>                        {org.adviser && (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm">
                              <div className="bg-gray-100 rounded-lg p-2">
                                <Crown className="w-4 h-4 text-gray-600" />
                              </div>
                              <span className="text-gray-600">Adviser</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900 truncate ml-2" title={org.adviser.name}>
                              {org.adviser.name}
                            </span>
                          </div>
                        )}

                        {org.accreditation_date && (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm">
                              <div className="bg-gray-100 rounded-lg p-2">
                                <Calendar className="w-4 h-4 text-gray-600" />
                              </div>
                              <span className="text-gray-600">Accredited</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">
                              {new Date(org.accreditation_date).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Action Button */}
                      <button className={`w-full mt-4 bg-gradient-to-r ${colors.bg} hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md group-hover:shadow-lg`}>
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
