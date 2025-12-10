import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { PatientSearch } from './components/PatientSearch';
import { PatientProfile } from './components/PatientProfile';
import { MainLayout } from './components/MainLayout';

export interface Patient {
  uhid: string;
  name: string;
  husbandName: string;
  phone: string;
  age: number;
  dob: string;
  address: string;
  bloodGroup: string;
  gravida?: string;
  para?: string;
  lastVisit: string;
}

export interface Appointment {
  id: string;
  patientUhid: string;
  date: string;
  time: string;
  doctor: string;
  visitType: string;
  status: 'Completed' | 'Upcoming' | 'Cancelled';
  notes?: string;
  prescriptions: Prescription[];
}

export interface Prescription {
  id: string;
  appointmentId: string;
  uploadDate: string;
  images: string[];
  notes?: string;
}

export interface User {
  username: string;
  name: string;
  role: 'admin' | 'receptionist';
}

type View = 'login' | 'dashboard' | 'patient-search' | 'patient-profile';

// Mock data
const mockPatients: Patient[] = [
  {
    uhid: 'MMC001',
    name: 'Priya Sharma',
    husbandName: 'Rajesh Sharma',
    phone: '+91 98765 43210',
    age: 28,
    dob: '1997-03-15',
    address: '123 MG Road, Bangalore - 560001',
    bloodGroup: 'O+',
    gravida: 'G2',
    para: 'P1',
    lastVisit: '2025-12-01'
  },
  {
    uhid: 'MMC002',
    name: 'Anjali Reddy',
    husbandName: 'Kiran Reddy',
    phone: '+91 98765 43211',
    age: 32,
    dob: '1993-07-22',
    address: '456 Brigade Road, Bangalore - 560025',
    bloodGroup: 'A+',
    gravida: 'G1',
    para: 'P0',
    lastVisit: '2025-11-28'
  },
  {
    uhid: 'MMC003',
    name: 'Lakshmi Nair',
    husbandName: 'Suresh Nair',
    phone: '+91 98765 43212',
    age: 25,
    dob: '2000-01-10',
    address: '789 Whitefield, Bangalore - 560066',
    bloodGroup: 'B+',
    gravida: 'G1',
    para: 'P0',
    lastVisit: '2025-12-05'
  },
  {
    uhid: 'MMC004',
    name: 'Deepa Kumar',
    husbandName: 'Anil Kumar',
    phone: '+91 98765 43213',
    age: 30,
    dob: '1995-05-18',
    address: '321 Jayanagar, Bangalore - 560041',
    bloodGroup: 'AB+',
    gravida: 'G3',
    para: 'P2',
    lastVisit: '2025-12-03'
  }
];

const mockAppointments: Appointment[] = [
  {
    id: 'APT001',
    patientUhid: 'MMC001',
    date: '2025-12-01',
    time: '10:00 AM',
    doctor: 'Dr. Manjunatha',
    visitType: 'ANC Checkup',
    status: 'Completed',
    notes: 'Regular checkup, all parameters normal',
    prescriptions: [
      {
        id: 'PRE001',
        appointmentId: 'APT001',
        uploadDate: '2025-12-01',
        images: ['https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400'],
        notes: 'Prenatal vitamins and iron supplements'
      }
    ]
  },
  {
    id: 'APT002',
    patientUhid: 'MMC001',
    date: '2025-11-15',
    time: '11:30 AM',
    doctor: 'Dr. Manjunatha',
    visitType: 'Ultrasound Scan',
    status: 'Completed',
    prescriptions: [
      {
        id: 'PRE002',
        appointmentId: 'APT002',
        uploadDate: '2025-11-15',
        images: [
          'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
          'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400'
        ],
        notes: 'Scan reports and medication'
      }
    ]
  },
  {
    id: 'APT003',
    patientUhid: 'MMC001',
    date: '2025-12-15',
    time: '09:00 AM',
    doctor: 'Dr. Manjunatha',
    visitType: 'ANC Checkup',
    status: 'Upcoming',
    prescriptions: []
  },
  {
    id: 'APT004',
    patientUhid: 'MMC002',
    date: '2025-11-28',
    time: '02:00 PM',
    doctor: 'Dr. Priya Rao',
    visitType: 'ANC Checkup',
    status: 'Completed',
    prescriptions: [
      {
        id: 'PRE003',
        appointmentId: 'APT004',
        uploadDate: '2025-11-28',
        images: ['https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400'],
        notes: 'Blood pressure monitoring advised'
      }
    ]
  },
  {
    id: 'APT005',
    patientUhid: 'MMC003',
    date: '2025-12-05',
    time: '03:30 PM',
    doctor: 'Dr. Manjunatha',
    visitType: 'First Visit',
    status: 'Completed',
    prescriptions: []
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedPatients = localStorage.getItem('mmc_patients');
    const savedAppointments = localStorage.getItem('mmc_appointments');
    
    if (savedPatients) {
      setPatients(JSON.parse(savedPatients));
    }
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('mmc_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('mmc_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const handleLogin = (username: string, password: string) => {
    // Mock authentication
    if (username === 'admin' && password === 'admin123') {
      const user: User = { username: 'admin', name: 'Administrator', role: 'admin' };
      setCurrentUser(user);
      setCurrentView('dashboard');
      return true;
    } else if (username === 'receptionist' && password === 'recep123') {
      const user: User = { username: 'receptionist', name: 'Anu', role: 'receptionist' };
      setCurrentUser(user);
      setCurrentView('dashboard');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setSelectedPatient(null);
  };

  const handleViewPatientProfile = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentView('patient-profile');
  };

  const handleAddAppointment = (appointment: Omit<Appointment, 'id' | 'prescriptions'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: `APT${Date.now()}`,
      prescriptions: []
    };
    setAppointments([...appointments, newAppointment]);
  };

  const handleUploadPrescription = (appointmentId: string, prescription: Omit<Prescription, 'id' | 'appointmentId'>) => {
    const newPrescription: Prescription = {
      ...prescription,
      id: `PRE${Date.now()}`,
      appointmentId
    };

    setAppointments(appointments.map(apt => {
      if (apt.id === appointmentId) {
        return {
          ...apt,
          prescriptions: [...apt.prescriptions, newPrescription]
        };
      }
      return apt;
    }));
  };

  if (currentView === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <MainLayout
      user={currentUser!}
      currentView={currentView}
      onNavigate={setCurrentView}
      onLogout={handleLogout}
    >
      {currentView === 'dashboard' && (
        <Dashboard
          patients={patients}
          appointments={appointments}
          onNavigateToSearch={() => setCurrentView('patient-search')}
        />
      )}
      
      {currentView === 'patient-search' && (
        <PatientSearch
          patients={patients}
          onViewProfile={handleViewPatientProfile}
        />
      )}
      
      {currentView === 'patient-profile' && selectedPatient && (
        <PatientProfile
          patient={selectedPatient}
          appointments={appointments.filter(apt => apt.patientUhid === selectedPatient.uhid)}
          onAddAppointment={handleAddAppointment}
          onUploadPrescription={handleUploadPrescription}
        />
      )}
    </MainLayout>
  );
}
