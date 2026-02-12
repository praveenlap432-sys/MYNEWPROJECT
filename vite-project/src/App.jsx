import Homepage from "./Homepage/Homepage";
import { Routes, Route } from "react-router-dom";
import Login from "./Login.jsx/Login";
import About from "./About/About";
import Footer from "./Footerpage/Footer";
import Booking from "./Bookingdetails/Booking";
import Register from "./Register/Register";
import ForgotPassword from "./Fpassword/ForgotPassword";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/register" element ={<Register />} />
        <Route path="/forgotpassword" element ={<ForgotPassword/>} />
      </Routes>

    
      <Footer />
    </>
  );
}

export default App;
