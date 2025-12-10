import { useState } from 'react';
import { Search, X, Eye } from 'lucide-react';
import type { Patient } from '../App';

interface PatientSearchProps {
  patients: Patient[];
  onViewProfile: (patient: Patient) => void;
}

export function PatientSearch({ patients, onViewProfile }: PatientSearchProps) {
  const [filters, setFilters] = useState({
    uhid: '',
    name: '',
    husbandName: '',
    phone: ''
  });

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    setFilters({ ...filters, [field]: value });
  };

  const handleClearFilters = () => {
    setFilters({
      uhid: '',
      name: '',
      husbandName: '',
      phone: ''
    });
  };

  const filteredPatients = patients.filter(patient => {
    const uhidMatch = !filters.uhid || patient.uhid.toLowerCase().includes(filters.uhid.toLowerCase());
    const nameMatch = !filters.name || patient.name.toLowerCase().includes(filters.name.toLowerCase());
    const husbandMatch = !filters.husbandName || patient.husbandName.toLowerCase().includes(filters.husbandName.toLowerCase());
    const phoneMatch = !filters.phone || patient.phone.includes(filters.phone);
    
    return uhidMatch && nameMatch && husbandMatch && phoneMatch;
  });

  const hasActiveFilters = Object.values(filters).some(v => v !== '');

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900">Patient Search</h1>
        <p className="text-gray-600 mt-2">Search and manage patient records</p>
      </div>

      {/* Search Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Search className="text-gray-400" size={20} />
            <h3 className="text-gray-900">Search Filters</h3>
          </div>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 transition-colors"
            >
              <X size={16} />
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* UHID */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">UHID</label>
            <input
              type="text"
              value={filters.uhid}
              onChange={(e) => handleFilterChange('uhid', e.target.value)}
              placeholder="Enter UHID"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Patient Name */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">Patient Name</label>
            <input
              type="text"
              value={filters.name}
              onChange={(e) => handleFilterChange('name', e.target.value)}
              placeholder="Enter patient name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Husband Name */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">Husband Name</label>
            <input
              type="text"
              value={filters.husbandName}
              onChange={(e) => handleFilterChange('husbandName', e.target.value)}
              placeholder="Enter husband name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">Phone Number</label>
            <input
              type="text"
              value={filters.phone}
              onChange={(e) => handleFilterChange('phone', e.target.value)}
              placeholder="Enter phone number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing <span className="text-gray-900">{filteredPatients.length}</span> of <span className="text-gray-900">{patients.length}</span> patients
        </p>
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredPatients.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" size={32} />
            </div>
            <p className="text-gray-900 mb-2">No patients found</p>
            <p className="text-gray-600 text-sm">
              {hasActiveFilters
                ? 'Try adjusting your search filters'
                : 'No patient records available'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    UHID
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Patient Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Husband Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Phone Number
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Age
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Last Visit
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPatients.map(patient => (
                  <tr
                    key={patient.uhid}
                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => onViewProfile(patient)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {patient.uhid}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                      {patient.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {patient.husbandName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {patient.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {patient.age}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {patient.lastVisit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewProfile(patient);
                        }}
                        className="text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                      >
                        <Eye size={16} />
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
