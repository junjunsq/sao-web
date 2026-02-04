import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { DataTable } from '@/components/data-table';
import { FilterBar } from '@/components/filter-bar';
import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Calendar, User, FileText, Plus } from 'lucide-react';
import { useState } from 'react';

interface DisciplinaryCase {
  id: number;
  student: {
    id: number;
    name: string;
    student_number: string;
  };
  case_number: string;
  violation_type: string;
  description: string;
  status: string;
  severity: string;
  reported_date: string;
  resolved_date: string | null;
  created_at: string;
}

interface DisciplineIndexProps {
  cases: {
    data: DisciplinaryCase[];
    links: any[];
  };
}

export default function DisciplineIndex({ cases }: DisciplineIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredData = cases.data.filter(caseItem => {
    const matchesSearch = 
      caseItem.case_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.violation_type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || caseItem.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = ['all', 'pending', 'under_review', 'resolved', 'dismissed'];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'minor': return 'bg-yellow-100 text-yellow-800';
      case 'moderate': return 'bg-orange-100 text-orange-800';
      case 'major': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const columns = [
    {
      header: 'Case Number',
      cell: (row: DisciplinaryCase) => (
        <div className="font-mono text-sm font-medium text-gray-900">
          {row.case_number}
        </div>
      ),
    },
    {
      header: 'Student',
      cell: (row: DisciplinaryCase) => (
        <div>
          <div className="font-medium text-gray-900">{row.student.name}</div>
          <div className="text-xs text-gray-500">{row.student.student_number}</div>
        </div>
      ),
    },
    {
      header: 'Violation Type',
      cell: (row: DisciplinaryCase) => (
        <div className="text-sm text-gray-700">{row.violation_type}</div>
      ),
    },
    {
      header: 'Severity',
      cell: (row: DisciplinaryCase) => (
        <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${getSeverityColor(row.severity)}`}>
          {row.severity.charAt(0).toUpperCase() + row.severity.slice(1)}
        </span>
      ),
    },
    {
      header: 'Status',
      cell: (row: DisciplinaryCase) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Reported Date',
      cell: (row: DisciplinaryCase) => (
        <div className="text-sm text-gray-600">
          {new Date(row.reported_date).toLocaleDateString()}
        </div>
      ),
    },
    {
      header: 'Actions',
      cell: (row: DisciplinaryCase) => (
        <Button
          onClick={() => router.visit(`/sao/discipline/${row.id}`)}
          variant="ghost"
          size="sm"
          className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <AppLayout>
      <Head title="Disciplinary Cases - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Disciplinary Cases"
            description="Manage and track student disciplinary cases and violations"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Discipline' }
            ]}
            actions={
              <Button
                onClick={() => router.visit('/sao/discipline/create')}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Report Case
              </Button>
            }
          />

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-red-100 rounded-lg p-3">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Cases</p>
                  <p className="text-2xl font-bold text-gray-900">{cases.data.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 rounded-lg p-3">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {cases.data.filter(c => c.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Under Review</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {cases.data.filter(c => c.status === 'under_review').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 rounded-lg p-3">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Resolved</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {cases.data.filter(c => c.status === 'resolved').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search by case number, student name, or violation type..."
            filters={
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </option>
                ))}
              </select>
            }
          />

          {/* Cases Table */}
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No cases found</h3>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            <DataTable
              data={filteredData}
              columns={columns}
            />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
