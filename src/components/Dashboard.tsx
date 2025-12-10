import { Search, Users, Calendar, UserPlus, TrendingUp } from 'lucide-react';
import type { Patient, Appointment } from '../App';

interface DashboardProps {
  patients: Patient[];
  appointments: Appointment[];
  onNavigateToSearch: () => void;
}

export function Dashboard({ patients, appointments, onNavigateToSearch }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(apt => apt.date === today);
  const recentPatients = [...patients].sort((a, b) => 
    new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime()
  ).slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-gray-900">Welcome Back!</h1>
        <p className="text-gray-600 mt-2">Here's what's happening at the clinic today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Patients */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{patients.length}</p>
          <p className="text-gray-600 text-sm">Total Patients</p>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-purple-600" size={24} />
            </div>
          </div>
          <p className="text-3xl text-gray-900 mb-1">{todayAppointments.length}</p>
          <p className="text-gray-600 text-sm">Today&apos;s Appointments</p>
        </div>

        {/* Upcoming */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-green-600" size={24} />
            </div>
          </div>
          <p className="text-3xl text-gray-900 mb-1">
            {appointments.filter(apt => apt.status === 'Upcoming').length}
          </p>
          <p className="text-gray-600 text-sm">Upcoming Appointments</p>
        </div>

        {/* New This Month */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <UserPlus className="text-orange-600" size={24} />
            </div>
          </div>
          <p className="text-3xl text-gray-900 mb-1">3</p>
          <p className="text-gray-600 text-sm">New This Month</p>
        </div>
      </div>

      {/* Quick Search Card */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <h2 className="text-white mb-2">Search Patients</h2>
            <p className="text-blue-100 mb-6">
              Quickly find patient records by UHID, name, phone number, or husband name
            </p>
            <button
              onClick={onNavigateToSearch}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              <Search size={20} />
              Go to Patient Search
            </button>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Search className="text-white" size={64} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Recent Patients</h3>
          <p className="text-gray-600 text-sm mt-1">Latest patient visits</p>
        </div>
        <div className="divide-y divide-gray-200">
          {recentPatients.map(patient => (
            <div key={patient.uhid} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-gray-900">{patient.name}</p>
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      {patient.uhid}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{patient.phone}</span>
                    <span>•</span>
                    <span>Last visit: {patient.lastVisit}</span>
                  </div>
                </div>
                <button
                  onClick={onNavigateToSearch}
                  className="text-blue-600 hover:text-blue-700 text-sm px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Appointments */}
      {todayAppointments.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-gray-900">Today&apos;s Appointments</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {todayAppointments.map(apt => {
              const patient = patients.find(p => p.uhid === apt.patientUhid);
              return (
                <div key={apt.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-900 mb-1">{patient?.name}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{apt.time}</span>
                        <span>•</span>
                        <span>{apt.doctor}</span>
                        <span>•</span>
                        <span>{apt.visitType}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
