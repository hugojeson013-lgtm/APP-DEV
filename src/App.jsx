import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './UserContext.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import ClientDashboard from './ClientDashboard.jsx';
import BookingScreen from './BookingScreen.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import UserProfile from './UserProfile.jsx';
import ContactAbout from './ContactAbout.jsx';
import TechnicianVerification from './TechnicianVerification.jsx';
import UserManagement from './UserManagement.jsx';
import TechnicianForm from './TechnicianForm.jsx';
import ActiveBookings from './ActiveBookings.jsx';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ClientDashboard />} />
          <Route path="/book" element={<BookingScreen />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/contact-about" element={<ContactAbout />} />
          <Route path="/admin/verification" element={<TechnicianVerification />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/add-technician" element={<TechnicianForm />} />
          <Route path="/admin/edit-technician/:id" element={<TechnicianForm />} />
          <Route path="/admin/bookings" element={<ActiveBookings />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App
