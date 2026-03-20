import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Mock data for demonstration
const technicianVerificationData = [
  { id: 'APP-01', name: 'Sarah Lee', date: '2024-05-20', status: 'Pending' },
  { id: 'APP-02', name: 'Tom Brown', date: '2024-05-19', status: 'Pending' },
  { id: 'APP-03', name: 'David Chen', date: '2024-05-18', status: 'Pending' },
];

export default function TechnicianVerification() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-center justify-center mb-6">
          <Link to="/admin" className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-8 h-8" fill="currentColor" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Technician Verification</h1>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">App ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {technicianVerificationData.map((row) => (
                  <tr key={row.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">{row.status}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-brandOrange-600 hover:text-brandOrange-900">Verify</button>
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