import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { useUsers } from './UserContext.jsx';

export default function TechnicianForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, addUser, updateUser } = useUsers();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    specialty: '',
    password: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      const technician = users.find(user => user.id === id);
      if (technician) {
        setFormData({ ...technician, password: '' }); // Don't show current password
      }
    }
  }, [id, isEditMode, users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
      // Allow only numbers and limit length to 11 digits
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 11) {
        setFormData(prev => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, mobile, address, specialty, password } = formData;

    if (!fullName || !email || !mobile || !address || !specialty) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!email.includes('@') || !email.includes('.com')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!isEditMode) { // Add mode validation
      if (!password) {
        setError('Password is required for new technicians.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if ((password.match(/\d/g) || []).length < 3) {
        setError('Password must contain at least 3 digits.');
        return;
      }
    } else if (password) { // Edit mode, but only if password is being changed
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if ((password.match(/\d/g) || []).length < 3) {
        setError('Password must contain at least 3 digits.');
        return;
      }
    }

    if (isEditMode) {
      const dataToUpdate = { ...formData };
      if (!password) delete dataToUpdate.password; // Don't update password if empty
      updateUser(id, dataToUpdate);
    } else {
      addUser({ ...formData, role: 'Technician' });
    }
    alert('SUCCESS');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="relative flex items-center justify-center mb-6 border-b pb-4">
          <Link to="/admin" className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-8 h-8" fill="currentColor" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <UserPlus className="w-8 h-8 mr-3 text-brandOrange-500" />
            {isEditMode ? 'Edit Technician' : 'Add New Technician'}
          </h1>
        </div>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700">Full Name</label><input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 p-2" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Email</label><input type="email" name="email" value={formData.email} onChange={handleChange} disabled={isEditMode} className={`mt-1 block w-full rounded-md p-2 ${isEditMode ? 'bg-gray-100 border-gray-200' : 'border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500'}`} /></div>
          <div><label className="block text-sm font-medium text-gray-700">Mobile Number</label><input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="11" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 p-2" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Address</label><input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 p-2" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Specialty</label><input type="text" name="specialty" placeholder="e.g. Apple Devices, Laptops" value={formData.specialty} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 p-2" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Password</label><input type="password" name="password" value={formData.password} onChange={handleChange} placeholder={isEditMode ? 'Leave blank to keep current password' : ''} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 p-2" /></div>
          <div className="pt-4"><button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brandOrange-500 hover:bg-brandOrange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brandOrange-500 active:scale-95 transition-transform">{isEditMode ? 'Save Changes' : 'Add Technician'}</button></div>
        </form>
      </div>
    </div>
  );
}