import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench, ArrowLeft } from 'lucide-react';
import { useUsers } from './UserContext.jsx';

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addUser } = useUsers();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
      // Allow only numbers and limit length
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 15) {
        setFormData({ ...formData, [name]: numericValue });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const { fullName, email, mobile, address, password } = formData;

    if (!fullName || !email || !mobile || !address || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (!email.includes('@') || !email.includes('.com')) {
      setError('Please enter a valid email address.');
      return;
    }

    addUser(formData); // Add new user to global state
    setError('');
    // On successful validation, navigate to dashboard with user data
    navigate('/dashboard', { state: { user: formData } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-peach-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 relative">
        <Link to="/" className="absolute top-8 left-8 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="flex flex-col items-center mb-8">
          <div className="bg-peach-100 p-3 rounded-full mb-4">
            <Wrench className="w-8 h-8 text-brandOrange-500" />
          </div>
          <h2 className="text-2xl font-bold text-brandOrange-900">Create Account</h2>
          <p className="text-sm text-gray-500 mt-1">Join CDO Repair Hub</p>
        </div>
        
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
            <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="15" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brandOrange-500 hover:bg-brandOrange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brandOrange-500 active:scale-95 transition-transform">
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account? <Link to="/" className="font-medium text-brandOrange-600 hover:text-brandOrange-500">Login</Link>
        </p>
      </div>
    </div>
  );
}