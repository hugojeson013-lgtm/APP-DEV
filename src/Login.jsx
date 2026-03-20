import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { useUsers } from './UserContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addUser } = useUsers();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (!email.includes('@') || !email.includes('.com')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    // On successful validation, create mock user data and navigate to dashboard
    const user = {
      fullName: 'Test User', // Mock data for login
      email: email,
      mobile: '09876543210', // Mock data
      address: 'Cagayan de Oro City' // Mock data
    };
    addUser(user); // Add user to global state if not present
    navigate('/dashboard', { state: { user: user } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-peach-50 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-peach-100 p-3 rounded-full mb-4">
            <Wrench className="w-8 h-8 text-brandOrange-500" />
          </div>
          <h2 className="text-2xl font-bold text-brandOrange-900">CDO REPAIR HUB</h2>
          <p className="text-sm text-gray-500 mt-1">Welcome Back!</p>
        </div>
        
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-peach-500 focus:ring-peach-500 bg-peach-50 p-2" />
          </div>
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brandOrange-500 hover:bg-brandOrange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brandOrange-500 active:scale-95 transition-transform">
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account? <Link to="/signup" className="font-medium text-brandOrange-600 hover:text-brandOrange-500">Register</Link>
        </p>
      </div>
    </div>
  );
}