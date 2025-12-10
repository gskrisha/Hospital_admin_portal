import { useState } from 'react';
import { Search, Edit2, Trash2, Phone, Mail, Calendar } from 'lucide-react';
import type { Patient } from '../App';

interface PatientListProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (id: string) => void;
}

export function PatientList({ patients, onEdit, onDelete }: PatientListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Patient Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredPatients.length} of {patients.length} patients
        </p>
      </div>

      {/* Patient Cards */}
      <div className="grid gap-4">
        {filteredPatients.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500">No patients found</p>
          </div>
        ) : (
          filteredPatients.map(patient => (
            <div
              key={patient.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  {/* Name and Age */}
                  <div className="flex items-center gap-3">
                    <h3 className="text-blue-900">{patient.name}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {patient.age} years
                    </span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                      {patient.bloodGroup}
                    </span>
                  </div>

                  {/* Contact Info */}
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Phone size={16} />
                      <span>{patient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={16} />
                      <span>{patient.email}</span>
                    </div>
                  </div>

                  {/* Medical Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={16} />
                      <span className="text-sm">Last Visit: {patient.lastVisit}</span>
                    </div>
                    {patient.dueDate && (
                      <div className="text-sm">
                        <span className="text-gray-500">Due Date: </span>
                        <span className="text-purple-700">{patient.dueDate}</span>
                      </div>
                    )}
                    {patient.trimester && (
                      <div className="text-sm">
                        <span className="text-gray-500">Trimester: </span>
                        <span className="text-purple-700">{patient.trimester}</span>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  {patient.notes && (
                    <div className="pt-2 text-sm text-gray-600 border-t border-gray-100">
                      <span className="text-gray-500">Notes: </span>
                      {patient.notes}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(patient)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit Patient"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button
                    onClick={() => onDelete(patient.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Patient"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
