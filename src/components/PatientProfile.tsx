import { useState } from 'react';
import { Calendar, Upload, Plus, X } from 'lucide-react';
import { Toast } from './Toast';
import type { Patient, Appointment } from '../App';

interface PatientProfileProps {
  patient: Patient;
  appointments: Appointment[];
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'prescriptions'>) => void;
  onUploadPrescription: (appointmentId: string, prescription: { uploadDate: string; images: string[]; notes?: string }) => void;
}

type Tab = 'appointments' | 'prescriptions';

export function PatientProfile({ patient, appointments, onAddAppointment, onUploadPrescription }: PatientProfileProps) {
  const [activeTab, setActiveTab] = useState<Tab>('appointments');
  const [showNewAppointmentModal, setShowNewAppointmentModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [selectedPrescription, setSelectedPrescription] = useState<{ images: string[]; notes?: string } | null>(null);

  const allPrescriptions = appointments.flatMap(apt =>
    apt.prescriptions.map(presc => ({
      ...presc,
      appointment: apt
    }))
  );

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-gray-900">{patient.name}</h1>
          <p className="text-gray-600 mt-1">UHID: {patient.uhid}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setSelectedAppointmentId('');
              setShowUploadModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Upload size={18} />
            Upload Prescription
          </button>
          <button
            onClick={() => setShowNewAppointmentModal(true)}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            New Appointment
          </button>
        </div>
      </div>

      {/* Patient Summary Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Patient Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-gray-600 text-sm mb-1">Full Name</p>
            <p className="text-gray-900">{patient.name}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Husband Name</p>
            <p className="text-gray-900">{patient.husbandName}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Age / DOB</p>
            <p className="text-gray-900">{patient.age} years ({patient.dob})</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Blood Group</p>
            <p className="text-gray-900">{patient.bloodGroup}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Phone Number</p>
            <p className="text-gray-900">{patient.phone}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Address</p>
            <p className="text-gray-900">{patient.address}</p>
          </div>
          {patient.gravida && (
            <div>
              <p className="text-gray-600 text-sm mb-1">Gravida / Para</p>
              <p className="text-gray-900">{patient.gravida} / {patient.para}</p>
            </div>
          )}
          <div>
            <p className="text-gray-600 text-sm mb-1">Last Visit</p>
            <p className="text-gray-900">{patient.lastVisit}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex gap-8 px-6">
            <button
              onClick={() => setActiveTab('appointments')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'appointments'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Appointments ({appointments.length})
            </button>
            <button
              onClick={() => setActiveTab('prescriptions')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'prescriptions'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Prescriptions ({allPrescriptions.length})
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'appointments' && (
            <AppointmentsTab
              appointments={appointments}
              onUploadPrescription={(aptId) => {
                setSelectedAppointmentId(aptId);
                setShowUploadModal(true);
              }}
              onViewPrescription={(images, notes) => {
                setSelectedPrescription({ images, notes });
              }}
            />
          )}

          {activeTab === 'prescriptions' && (
            <PrescriptionsTab
              prescriptions={allPrescriptions}
              onViewPrescription={(images, notes) => {
                setSelectedPrescription({ images, notes });
              }}
            />
          )}
        </div>
      </div>

      {/* New Appointment Modal */}
      {showNewAppointmentModal && (
        <NewAppointmentModal
          patientUhid={patient.uhid}
          onClose={() => setShowNewAppointmentModal(false)}
          onSubmit={(apt) => {
            onAddAppointment(apt);
            setShowNewAppointmentModal(false);
            showToast('Appointment created successfully', 'success');
          }}
        />
      )}

      {/* Upload Prescription Modal */}
      {showUploadModal && (
        <UploadPrescriptionModal
          appointments={appointments}
          selectedAppointmentId={selectedAppointmentId}
          onClose={() => setShowUploadModal(false)}
          onSubmit={(aptId, prescription) => {
            onUploadPrescription(aptId, prescription);
            setShowUploadModal(false);
            showToast('Prescription uploaded successfully', 'success');
          }}
        />
      )}

      {/* Prescription Viewer Modal */}
      {selectedPrescription && (
        <PrescriptionViewerModal
          images={selectedPrescription.images}
          notes={selectedPrescription.notes}
          onClose={() => setSelectedPrescription(null)}
        />
      )}

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

// Appointments Tab Component
function AppointmentsTab({
  appointments,
  onUploadPrescription,
  onViewPrescription
}: {
  appointments: Appointment[];
  onUploadPrescription: (appointmentId: string) => void;
  onViewPrescription: (images: string[], notes?: string) => void;
}) {
  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
        <p className="text-gray-600">No appointments yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Date</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Time</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Doctor</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Visit Type</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Status</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Prescriptions</th>
            <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {appointments.map(apt => (
            <tr key={apt.id} className="hover:bg-gray-50">
              <td className="px-4 py-4 text-gray-900">{apt.date}</td>
              <td className="px-4 py-4 text-gray-600">{apt.time}</td>
              <td className="px-4 py-4 text-gray-600">{apt.doctor}</td>
              <td className="px-4 py-4 text-gray-600">{apt.visitType}</td>
              <td className="px-4 py-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    apt.status === 'Completed'
                      ? 'bg-green-100 text-green-700'
                      : apt.status === 'Upcoming'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {apt.status}
                </span>
              </td>
              <td className="px-4 py-4">
                {apt.prescriptions.length > 0 ? (
                  <button
                    onClick={() => onViewPrescription(apt.prescriptions[0].images, apt.prescriptions[0].notes)}
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    {apt.prescriptions.length} file(s)
                  </button>
                ) : (
                  <span className="text-gray-400 text-sm">None</span>
                )}
              </td>
              <td className="px-4 py-4">
                <button
                  onClick={() => onUploadPrescription(apt.id)}
                  className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                >
                  <Upload size={14} />
                  Add Photo
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Prescriptions Tab Component
function PrescriptionsTab({
  prescriptions,
  onViewPrescription
}: {
  prescriptions: Array<{ id: string; uploadDate: string; images: string[]; notes?: string; appointment: Appointment }>;
  onViewPrescription: (images: string[], notes?: string) => void;
}) {
  if (prescriptions.length === 0) {
    return (
      <div className="text-center py-12">
        <Upload className="mx-auto text-gray-400 mb-4" size={48} />
        <p className="text-gray-600">No prescriptions uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {prescriptions.map(presc => (
        <div key={presc.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-gray-900 mb-1">
                {presc.appointment.date} - {presc.appointment.time}
              </p>
              <p className="text-gray-600 text-sm">{presc.appointment.doctor}</p>
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
              {presc.images.length} image(s)
            </span>
          </div>
          <div className="flex gap-2 mb-3">
            {presc.images.slice(0, 2).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Prescription ${idx + 1}`}
                className="w-20 h-20 object-cover rounded border border-gray-200"
              />
            ))}
            {presc.images.length > 2 && (
              <div className="w-20 h-20 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-gray-600 text-sm">
                +{presc.images.length - 2}
              </div>
            )}
          </div>
          <button
            onClick={() => onViewPrescription(presc.images, presc.notes)}
            className="text-blue-600 hover:text-blue-700 text-sm"
          >
            View All
          </button>
        </div>
      ))}
    </div>
  );
}

// New Appointment Modal Component
function NewAppointmentModal({
  patientUhid,
  onClose,
  onSubmit
}: {
  patientUhid: string;
  onClose: () => void;
  onSubmit: (appointment: Omit<Appointment, 'id' | 'prescriptions'>) => void;
}) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    doctor: '',
    visitType: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      patientUhid,
      date: formData.date,
      time: formData.time,
      doctor: formData.doctor,
      visitType: formData.visitType,
      status: 'Upcoming',
      notes: formData.notes
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-gray-900">New Appointment</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Date *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Time *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Doctor *</label>
            <select
              required
              value={formData.doctor}
              onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Doctor</option>
              <option value="Dr. Manjunatha">Dr. Manjunatha</option>
              <option value="Dr. Priya Rao">Dr. Priya Rao</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Visit Type *</label>
            <select
              required
              value={formData.visitType}
              onChange={(e) => setFormData({ ...formData, visitType: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Visit Type</option>
              <option value="ANC Checkup">ANC Checkup</option>
              <option value="Ultrasound Scan">Ultrasound Scan</option>
              <option value="First Visit">First Visit</option>
              <option value="Follow-up">Follow-up</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Appointment
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Upload Prescription Modal Component
function UploadPrescriptionModal({
  appointments,
  selectedAppointmentId,
  onClose,
  onSubmit
}: {
  appointments: Appointment[];
  selectedAppointmentId: string;
  onClose: () => void;
  onSubmit: (appointmentId: string, prescription: { uploadDate: string; images: string[]; notes?: string }) => void;
}) {
  const [appointmentId, setAppointmentId] = useState(selectedAppointmentId);
  const [notes, setNotes] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointmentId || imageUrls.length === 0) return;

    onSubmit(appointmentId, {
      uploadDate: new Date().toISOString().split('T')[0],
      images: imageUrls,
      notes
    });
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImageUrls([...imageUrls, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-gray-900">Upload Prescription</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Attach to Appointment *</label>
            <select
              required
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Appointment</option>
              {appointments.map(apt => (
                <option key={apt.id} value={apt.id}>
                  {apt.date} - {apt.time} - {apt.doctor} ({apt.visitType})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Prescription Images *</label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Paste image URL (e.g., from Unsplash)"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
              {imageUrls.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {imageUrls.map((url, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={url}
                        alt={`Upload ${idx + 1}`}
                        className="w-full h-24 object-cover rounded border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Add notes about the prescription..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </div>

          {imageUrls.length === 0 && (
            <p className="text-red-600 text-sm">Please add at least one prescription image</p>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={!appointmentId || imageUrls.length === 0}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Save Prescription
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Prescription Viewer Modal
function PrescriptionViewerModal({
  images,
  notes,
  onClose
}: {
  images: string[];
  notes?: string;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50">
      <div className="max-w-4xl w-full">
        <div className="flex items-center justify-between mb-4">
          <p className="text-white">
            Image {currentIndex + 1} of {images.length}
          </p>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            <X size={32} />
          </button>
        </div>
        <div className="bg-white rounded-lg p-4 mb-4">
          <img
            src={images[currentIndex]}
            alt={`Prescription ${currentIndex + 1}`}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
        </div>
        {notes && (
          <div className="bg-white rounded-lg p-4 mb-4">
            <p className="text-gray-600 text-sm mb-1">Notes:</p>
            <p className="text-gray-900">{notes}</p>
          </div>
        )}
        {images.length > 1 && (
          <div className="flex justify-center gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full ${
                  idx === currentIndex ? 'bg-white' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
