import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { store } from '@/routes/sao/discipline';
import { Form } from '@inertiajs/react';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import InputError from '@/components/input-error';

interface Student {
  id: number;
  name: string;
  student_number: string;
}

interface CreateDisciplineCaseProps {
  students: Student[];
}

export default function CreateDisciplineCase({ students }: CreateDisciplineCaseProps) {
  return (
    <AppLayout>
      <Head title="Report Disciplinary Case - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Report Disciplinary Case"
            description="Record a new disciplinary case or violation"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Discipline', href: '/sao/discipline' },
              { label: 'Report Case' }
            ]}
            actions={
              <Button
                onClick={() => router.visit('/sao/discipline')}
                variant="outline"
                className="border-gray-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cases
              </Button>
            }
          />

          <Card className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-3">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Case Information</h2>
                <p className="text-sm text-gray-600">Fill in the details of the disciplinary case</p>
              </div>
            </div>

            <Form {...store.form()} className="space-y-6">
              {({ processing, errors }) => (
                <>
                  {/* Student Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="student_id" className="text-sm font-semibold text-gray-700">
                      Student <span className="text-red-600">*</span>
                    </Label>
                    <select
                      id="student_id"
                      name="student_id"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    >
                      <option value="">Select a student...</option>
                      {students.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.name} {student.student_number ? `(${student.student_number})` : ''}
                        </option>
                      ))}
                    </select>
                    <InputError message={errors.student_id} />
                  </div>

                  {/* Violation Type */}
                  <div className="space-y-2">
                    <Label htmlFor="violation_type" className="text-sm font-semibold text-gray-700">
                      Violation Type <span className="text-red-600">*</span>
                    </Label>
                    <select
                      id="violation_type"
                      name="violation_type"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    >
                      <option value="">Select violation type...</option>
                      <option value="Academic Dishonesty">Academic Dishonesty</option>
                      <option value="Attendance Violation">Attendance Violation</option>
                      <option value="Behavioral Misconduct">Behavioral Misconduct</option>
                      <option value="Bullying/Harassment">Bullying/Harassment</option>
                      <option value="Damage to Property">Damage to Property</option>
                      <option value="Disrespect to Authority">Disrespect to Authority</option>
                      <option value="Dress Code Violation">Dress Code Violation</option>
                      <option value="Fighting">Fighting</option>
                      <option value="Substance Abuse">Substance Abuse</option>
                      <option value="Technology Misuse">Technology Misuse</option>
                      <option value="Theft">Theft</option>
                      <option value="Other">Other</option>
                    </select>
                    <InputError message={errors.violation_type} />
                  </div>

                  {/* Severity */}
                  <div className="space-y-2">
                    <Label htmlFor="severity" className="text-sm font-semibold text-gray-700">
                      Severity Level <span className="text-red-600">*</span>
                    </Label>
                    <select
                      id="severity"
                      name="severity"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    >
                      <option value="">Select severity level...</option>
                      <option value="minor">Minor - Verbal warning or light sanction</option>
                      <option value="moderate">Moderate - Written warning or suspension</option>
                      <option value="major">Major - Serious consequences required</option>
                      <option value="severe">Severe - Immediate action necessary</option>
                    </select>
                    <InputError message={errors.severity} />
                  </div>

                  {/* Incident Date */}
                  <div className="space-y-2">
                    <Label htmlFor="incident_date" className="text-sm font-semibold text-gray-700">
                      Incident Date <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="incident_date"
                      name="incident_date"
                      type="date"
                      required
                      className="border-gray-300 focus:ring-red-500 focus:border-red-500"
                    />
                    <InputError message={errors.incident_date} />
                  </div>

                  {/* Reported By */}
                  <div className="space-y-2">
                    <Label htmlFor="reported_by" className="text-sm font-semibold text-gray-700">
                      Reported By <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="reported_by"
                      name="reported_by"
                      type="text"
                      required
                      placeholder="Name of person reporting the incident"
                      className="border-gray-300 focus:ring-red-500 focus:border-red-500"
                    />
                    <InputError message={errors.reported_by} />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-semibold text-gray-700">
                      Incident Description <span className="text-red-600">*</span>
                    </Label>
                    <Textarea
                      id="description"
                      name="description"
                      required
                      rows={6}
                      placeholder="Provide a detailed description of the incident, including what happened, when, where, and any witnesses..."
                      className="border-gray-300 focus:ring-red-500 focus:border-red-500 resize-none"
                    />
                    <InputError message={errors.description} />
                    <p className="text-xs text-gray-500">
                      Be as detailed as possible. Include specific actions, context, and any relevant information.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
                    <Button
                      type="button"
                      onClick={() => router.visit('/sao/discipline')}
                      variant="outline"
                      className="border-gray-300 hover:bg-gray-50"
                      disabled={processing}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={processing}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl transition-all"
                    >
                      {processing ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Report Case
                        </>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </Form>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
