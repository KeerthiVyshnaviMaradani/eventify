import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Signup from "./Signup";
import Contact from "./Contact";
import Home from "./Home";
import MyBookings from "./MyBookings";
import BookEvent from "./BookEvent";
import EventManagerLogin from "./EventManagerLogin";
import UserProfile from "./UserProfile";
import EventManagerDashboard from "./EventManagerDashboard";
import Abasic from "./Abasic";
import Bbasic from "./Bbasic";
import EventManagerBookings from "./EventManagerBookings";
import CompletedEventDetails from "./CompletedEventDetails";








function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Page */}
        <Route path="/" element={<Home />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Signup Page */}
        <Route path="/signup" element={<Signup />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/home" element={<Home />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/bookevent" element={<BookEvent />} />
        <Route path="/eventmanagerlogin" element={<EventManagerLogin />} />
        <Route path="/eventmanagerdashboard" element={<EventManagerDashboard />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/abasic" element={<Abasic />} />
        <Route path="/bbasic" element={<Bbasic />} />
        <Route path="/eventmanagerbookings" element={<EventManagerBookings />} />
        <Route path="/completedeventdetails" element={<CompletedEventDetails />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;
