import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Mock Data for demonstration
const activeBookingsData = [
  { id: 'BK-001', customer: 'John Doe', device: 'iPhone 13', problem: 'Cracked Screen', status: 'In Progress' },
  { id: 'BK-002', customer: 'Jane Smith', device: 'MacBook Pro 14"', problem: 'Won\'t turn on', status: 'Awaiting Parts' },
  { id: 'BK-003', customer: 'Peter Jones', device: 'Samsung S22', problem: 'Battery drain', status: 'In Progress' },
];

export default function ActiveBookings() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-center justify-center mb-6">
          <Link to="/admin" className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-8 h-8" fill="currentColor" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Active Bookings</h1>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Device</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problem</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {activeBookingsData.map((row) => (
                  <tr key={row.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.customer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.device}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.problem}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${row.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{row.status}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-brandOrange-600 hover:text-brandOrange-900">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}