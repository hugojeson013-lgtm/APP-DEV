import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useUsers } from './UserContext.jsx';

export default function UserManagement() {
  const { users, deleteUser } = useUsers();

  const userManagementData = users.map(u => ({
    id: u.id,
    name: u.fullName,
    email: u.email,
    role: u.role
  }));

  const handleDelete = (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete the user "${userName}"?`)) {
      deleteUser(userId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-center justify-center mb-6">
          <Link to="/admin" className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-8 h-8" fill="currentColor" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {userManagementData.map((row) => (
                  <tr key={row.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.role}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                      {row.role === 'Technician' && (
                        <Link to={`/admin/edit-technician/${row.id}`} className="text-brandOrange-600 hover:text-brandOrange-900">Edit</Link>
                      )}
                      <button onClick={() => handleDelete(row.id, row.name)} className="text-red-600 hover:text-red-900">Delete</button>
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