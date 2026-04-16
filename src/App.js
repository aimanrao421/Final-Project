import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// CONTEXT & PROTECTION
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/protectedRouter';

// COMPONENTS
import Navbar from './components/Navbar';
import Footer from './components/footer';

// SCREENS
import Home from './screens/Home';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Services from './screens/service';      
import Products from './screens/products';      
import Contact from './screens/Contact';
import Profile from './screens/profile';
import Offers from './screens/offer'; 
import Stories from './screens/Stories'; 
import ForgotPassword from './screens/ForgotPassword';
import ServiceDetailScreen from './screens/ServiceDetailScreen'; 
import Booking from './screens/booking'; 
import Basket from './screens/Basket'; 
// ✅ Checkout screen import (Screens folder se)
import Checkout from './screens/Checkout'; 

const AppContent = () => {
  const location = useLocation();
  
  const currentPath = location.pathname.toLowerCase();
  const hideHeaderFooter = currentPath === "/login" || currentPath === "/signup" || currentPath === "/forgot-password";

  return (
    <>
      {!hideHeaderFooter && <Navbar />}
      
      <div style={{ minHeight: '80vh', paddingTop: hideHeaderFooter ? '0px' : '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/basket" element={<Basket />} />
          
          {/* ✅ Checkout Route added here */}
          <Route path="/checkout" element={<Checkout />} />

          {/* Protected Routes */}
          <Route path="/booking/:id" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          {/* Service Detail Route */}
          <Route path="/service-details/:id" element={<ServiceDetailScreen />} />
          
          <Route path="*" element={<div style={{textAlign:'center', padding:50}}>404 - Page Not Found</div>} />
        </Routes>
      </div>

      {!hideHeaderFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;