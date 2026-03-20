import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, BookOpen, UserCheck, Users, UserPlus } from 'lucide-react';
import { useUsers } from './UserContext.jsx';

// Mock Data
const pendingRepairsData = [
  { id: 'BK-001', customer: 'John Doe', device: 'iPhone 13', problem: 'Cracked Screen' },
  { id: 'BK-002', customer: 'Jane Smith', device: 'MacBook Pro 14"', problem: 'Won\'t turn on' },
  { id: 'BK-003', customer: 'Peter Jones', device: 'Samsung S22', problem: 'Battery drain' },
];

const completedTodayData = [
  { id: 'BK-004', device: 'iPad Air', technician: 'Alex Green' },
  { id: 'BK-005', device: 'Dell XPS 13', technician: 'Maria Garcia' },
];

export default function AdminDashboard() {
  const [activeModal, setActiveModal] = useState(null);
  const { users } = useUsers();

  const activeTechniciansData = users
    .filter(u => u.role === 'Technician')
    .map(u => ({ id: u.id.replace('USR', 'TECH'), name: u.fullName, specialty: u.specialty || 'General', location: u.address }));

  const renderModalContent = () => {
    if (!activeModal) return null;
    const { title, data, headers } = activeModal;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-3xl transform transition-all">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h3 className="text-xl font-bold text-brandOrange-900">{title}</h3>
            <button onClick={() => setActiveModal(null)} className="p-1 rounded-full hover:bg-gray-200">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="overflow-y-auto max-h-[60vh]">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {headers.map(header => (
                    <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.map((row) => (
                  <tr key={row.id}>
                    {Object.values(row).map((value, index) => (
                      <td key={index} className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen flex bg-gray-100">
        {/* Sidebar */}
        <div className="w-64 bg-brandOrange-900 text-white p-6">
          <h2 className="text-xl font-bold mb-8 text-peach-100">Admin</h2>
          <nav className="space-y-4">
            <Link to="/admin/bookings" className="flex items-center justify-center text-lg font-bold text-center py-3 px-4 rounded border-2 border-peach-100/20 hover:bg-brandOrange-800 hover:border-peach-100/50 transition-all active:scale-95"><BookOpen className="w-5 h-5 mr-3" />Active Bookings</Link>
            <Link to="/admin/verification" className="flex items-center justify-center text-lg font-bold text-center py-3 px-4 rounded border-2 border-peach-100/20 hover:bg-brandOrange-800 hover:border-peach-100/50 transition-all active:scale-95"><UserCheck className="w-5 h-5 mr-3" />Technician Verification</Link>
            <Link to="/admin/users" className="flex items-center justify-center text-lg font-bold text-center py-3 px-4 rounded border-2 border-peach-100/20 hover:bg-brandOrange-800 hover:border-peach-100/50 transition-all active:scale-95"><Users className="w-5 h-5 mr-3" />User Management</Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">System Overview</h1>
            <Link to="/admin/add-technician" className="flex items-center justify-center bg-brandOrange-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-brandOrange-600 transition-colors active:scale-95">
              <UserPlus className="w-5 h-5 mr-2" />
              Add Technician
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div onClick={() => setActiveModal({ title: 'Pending Repairs', data: pendingRepairsData, headers: ['Booking ID', 'Customer', 'Device', 'Problem'] })} className="bg-white p-6 rounded-lg shadow border-t-4 border-brandOrange-500 cursor-pointer hover:shadow-xl transition-shadow">
              <h3 className="text-gray-500 text-sm font-bold">Pending Repairs</h3>
              <p className="text-3xl font-bold mt-2">{pendingRepairsData.length}</p>
            </div>
            <div onClick={() => setActiveModal({ title: 'Active Technicians', data: activeTechniciansData, headers: ['Tech ID', 'Name', 'Specialty', 'Location'] })} className="bg-white p-6 rounded-lg shadow border-t-4 border-peach-500 cursor-pointer hover:shadow-xl transition-shadow">
              <h3 className="text-gray-500 text-sm font-bold">Active Technicians</h3>
              <p className="text-3xl font-bold mt-2">{activeTechniciansData.length}</p>
            </div>
            <div onClick={() => setActiveModal({ title: 'Completed Today', data: completedTodayData, headers: ['Booking ID', 'Device', 'Technician'] })} className="bg-white p-6 rounded-lg shadow border-t-4 border-green-500 cursor-pointer hover:shadow-xl transition-shadow">
              <h3 className="text-gray-500 text-sm font-bold">Completed Today</h3>
              <p className="text-3xl font-bold mt-2">{completedTodayData.length}</p>
            </div>
          </div>
        </div>
      </div>
      {renderModalContent()}
    </>
  );
}