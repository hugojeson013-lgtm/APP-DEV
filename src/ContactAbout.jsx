import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Info } from 'lucide-react';

export default function ContactAbout() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div className="min-h-screen bg-peach-50 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
        <div className="relative flex items-center justify-center mb-6 border-b pb-4">
          <Link to="/dashboard" state={{ user }} className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h2 className="text-2xl font-bold text-brandOrange-900">About & Contact Us</h2>
        </div>

        <div className="space-y-8">
          {/* About Us Section */}
          <div>
            <h3 className="text-xl font-semibold text-brandOrange-900 flex items-center mb-3">
              <Info className="w-5 h-5 mr-2" />
              About CDO Repair Hub
            </h3>
            <p className="text-gray-700 leading-relaxed">
              CDO Repair Hub is your one-stop solution for reliable and fast gadget repairs in Cagayan de Oro City. We connect you with skilled technicians who can fix a wide range of devices, from mobile phones and laptops to game consoles and cameras. Our mission is to provide a convenient and trustworthy platform for all your tech repair needs.
            </p>
          </div>

          {/* Contact Us Section */}
          <div>
            <h3 className="text-xl font-semibold text-brandOrange-900 flex items-center mb-3">
              <Mail className="w-5 h-5 mr-2" />
              Get in Touch
            </h3>
            <p className="text-gray-700 mb-4">
              Have questions or need support? Reach out to us through any of the following channels. We're here to help!
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center"><span className="font-medium w-24">Email:</span><a href="mailto:support@cdorepairhub.com" className="text-brandOrange-600 hover:underline">support@cdorepairhub.com</a></li>
              <li className="flex items-center"><span className="font-medium w-24">Phone:</span><span>(088) 123-4567</span></li>
              <li className="flex items-center"><span className="font-medium w-24">Address:</span><span>123 Techie Lane, Carmen, Cagayan de Oro City</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}