import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { FilterBar } from '@/components/filter-bar';
import { DataTable } from '@/components/data-table';
import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { Plus, FileCheck, User, GraduationCap, Calendar } from 'lucide-react';
import { useState } from 'react';

interface Clearance {
  id: number;
  student_number: string;
  course: string;
  year_level: string;
  semester: string;
  school_year: string;
  status: string;
  created_at: string;
  user: {
    name: string;
  };
}

interface ClearancesIndexProps {
  clearances: {
    data: Clearance[];
    links: any[];
  };
}

export default function ClearancesIndex({ clearances }: ClearancesIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = clearances.data.filter(clearance =>
    clearance.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    clearance.student_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    clearance.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    {
      header: 'Student',
      accessor: (clearance: Clearance) => (
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 rounded-lg p-2">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <div className="font-semibold text-gray-900">{clearance.user.name}</div>
            <div className="text-sm text-gray-500">{clearance.student_number}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Course & Year',
      accessor: (clearance: Clearance) => (
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-purple-600" />
          <div>
            <div className="font-medium text-gray-900">{clearance.course}</div>
            <div className="text-sm text-gray-500">{clearance.year_level}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Period',
      accessor: (clearance: Clearance) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-green-600" />
          <div>
            <div className="font-medium text-gray-900">{clearance.school_year}</div>
            <div className="text-sm text-gray-500">{clearance.semester}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: (clearance: Clearance) => <StatusBadge status={clearance.status} />,
    },
    {
      header: 'Created',
      accessor: (clearance: Clearance) => (
        <span className="text-sm text-gray-600">
          {new Date(clearance.created_at).toLocaleDateString()}
        </span>
      ),
    },
  ];

  return (
    <AppLayout>
      <Head title="Clearances - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Student Clearances"
            description="Track and manage your clearance requirements"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Clearances' }
            ]}
            actions={
              <Button
                onClick={() => router.visit('/sao/clearances/create')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Request Clearance
              </Button>
            }
          />

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <FileCheck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{clearances.data.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-yellow-100 rounded-lg p-3">
                  <FileCheck className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {clearances.data.filter(c => c.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 rounded-lg p-3">
                  <FileCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Approved</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {clearances.data.filter(c => c.status === 'approved').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 rounded-lg p-3">
                  <FileCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {clearances.data.filter(c => c.status === 'completed').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search by student name, number, or course..."
          />

          {/* Data Table */}
          <DataTable
            data={filteredData}
            columns={columns}
            emptyMessage="No clearances found"
            onRowClick={(clearance) => router.visit(`/sao/clearances/${clearance.id}`)}
          />
        </div>
      </div>
    </AppLayout>
  );
}
