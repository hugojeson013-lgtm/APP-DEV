import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, Edit, X } from 'lucide-react';

export default function UserProfile() {
  const location = useLocation();
  const navigate = useNavigate();

  // Set initial user data from navigation state or fallback to mock data
  const initialUser = location.state?.user || {
    fullName: 'User Name',
    email: 'user.email@example.com',
    mobile: '09123456789',
    address: 'Cagayan de Oro City'
  };

  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);

  const handleEditToggle = () => {
    if (isEditing) {
      // "Save" was clicked. In a real app, you'd send this to a server.
      // For now, we'll just update the initialUser state for the session.
      navigate(location.pathname, { state: { user }, replace: true });
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setUser(initialUser); // Revert changes to original
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prevUser => ({ ...prevUser, [name]: value }));
  };

  const userInitial = user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U';

  return (
    <div className="min-h-screen bg-peach-50 p-6">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="relative flex items-center justify-center mb-6 border-b pb-4">
          <Link to="/dashboard" state={{ user }} className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h2 className="text-2xl font-bold text-brandOrange-900">User Profile</h2>
          <div className="absolute right-0 flex items-center space-x-2">
            {isEditing && (
              <button onClick={handleCancel} className="p-2 rounded-full hover:bg-gray-100 text-gray-600 active:scale-95 transition-transform">
                <X className="w-5 h-5" />
              </button>
            )}
            <button onClick={handleEditToggle} className="p-2 rounded-full hover:bg-gray-100 text-brandOrange-600 active:scale-95 transition-transform">
              {isEditing ? <span className="font-semibold text-sm">Save</span> : <Edit className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-brandOrange-500 rounded-full flex items-center justify-center text-white font-bold text-4xl mb-4">
            {userInitial}
          </div>
          <h3 className="text-xl font-semibold text-gray-800">{user.fullName}</h3>
          <p className="text-gray-500">{user.email}</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" name="fullName" value={user.fullName} onChange={handleChange} disabled={!isEditing} className={`mt-1 block w-full rounded-md p-2 ${!isEditing ? 'bg-gray-100 border-gray-200' : 'bg-peach-50 border-gray-300 focus:ring-brandOrange-500 focus:border-brandOrange-500'}`} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={user.email} disabled className="mt-1 block w-full rounded-md border-gray-200 bg-gray-100 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
            <input type="tel" name="mobile" value={user.mobile} onChange={handleChange} disabled={!isEditing} className={`mt-1 block w-full rounded-md p-2 ${!isEditing ? 'bg-gray-100 border-gray-200' : 'bg-peach-50 border-gray-300 focus:ring-brandOrange-500 focus:border-brandOrange-500'}`} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input type="text" name="address" value={user.address} onChange={handleChange} disabled={!isEditing} className={`mt-1 block w-full rounded-md p-2 ${!isEditing ? 'bg-gray-100 border-gray-200' : 'bg-peach-50 border-gray-300 focus:ring-brandOrange-500 focus:border-brandOrange-500'}`} />
          </div>

          <div className="pt-4">
            <Link to="/" className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 active:scale-95 transition-transform">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}