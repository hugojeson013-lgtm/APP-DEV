import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function BookingScreen() {
  const location = useLocation();
  const user = location.state?.user;
  const [deviceModel, setDeviceModel] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    if (location.state?.deviceModel) {
      setDeviceModel(location.state.deviceModel);
    }
  }, [location.state?.deviceModel]);

  const handlePhoneNumberChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 11) {
      setPhoneNumber(value);
    }
  };

  return (
    <div className="min-h-screen bg-peach-50 p-6">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="relative flex items-center justify-center mb-6 border-b pb-2">
            <Link to="/dashboard" state={{ user }} className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
                <ArrowLeft className="w-6 h-6" />
            </Link>
            <h2 className="text-2xl font-bold text-brandOrange-900">Book a Repair</h2>
        </div>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Device Model</label>
            <input
              type="text"
              placeholder="e.g. iPhone 12 Pro"
              value={deviceModel}
              onChange={(e) => setDeviceModel(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-peach-50 focus:ring-brandOrange-500 focus:border-brandOrange-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-peach-50">
              <option>Select a barangay in CDO...</option>
              <option>Balulang</option>
              <option>Bugo</option>
              <option>Bulua</option>
              <option>Camaman-an</option>
              <option>Canitoan</option>
              <option>Carmen</option>
              <option>Consolacion</option>
              <option>Cugman</option>
              <option>Gusa</option>
              <option>Iponan</option>
              <option>Kauswagan</option>
              <option>Lapasan</option>
              <option>Lumbia</option>
              <option>Macasandig</option>
              <option>Nazareth</option>
              <option>Patag</option>
              <option>Puntod</option>
              <option>Tablon</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              maxLength="11"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-peach-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Problem Description</label>
            <textarea rows="4" className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-peach-50"></textarea>
          </div>
          <button type="button" className="w-full bg-brandOrange-500 text-white py-3 rounded-md font-bold hover:bg-brandOrange-600 transition-colors active:scale-95 transition-transform">
            Submit Repair Request
          </button>
        </form>
      </div>
    </div>
  );
}