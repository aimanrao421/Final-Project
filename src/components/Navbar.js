import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { auth } from '../firebase/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { FaUserCircle, FaCaretDown } from 'react-icons/fa';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setShowDropdown(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.navbar}>
      {/* 1. Logo aur Brand Name - Clicking this takes you Home */}
      <div style={styles.logoSection} onClick={() => navigate('/')}>
        <img 
          src="https://parisabeauty.simplybook.me/uploads/parisabeauty/image_files/preview/5af8e95f073f5fd0f441525ccea4de40.png" 
          alt="Parisa Logo" 
          style={styles.logoImg} 
        />
        <span style={styles.brandName}>Parisa Salon</span>
      </div>

      {/* 2. Updated Links: Home removed, Stories added after Offers */}
      <div style={styles.navLinks}>
        <Link to="/services" style={{...styles.link, color: isActive('/services') ? '#000' : '#888', fontWeight: isActive('/services') ? 'bold' : '500'}}>Services</Link>
        <Link to="/products" style={{...styles.link, color: isActive('/products') ? '#000' : '#888', fontWeight: isActive('/products') ? 'bold' : '500'}}>Products</Link>
        <Link to="/offers" style={{...styles.link, color: isActive('/offers') ? '#000' : '#888', fontWeight: isActive('/offers') ? 'bold' : '500'}}>Offers</Link>
        
        {/* Naya Stories Link */}
        <Link to="/stories" style={{...styles.link, color: isActive('/stories') ? '#000' : '#888', fontWeight: isActive('/stories') ? 'bold' : '500'}}>Stories</Link>
        
        <Link to="/contact" style={{...styles.link, color: isActive('/contact') ? '#000' : '#888', fontWeight: isActive('/contact') ? 'bold' : '500'}}>Contact Us</Link>
      </div>

      {/* Auth Section */}
      <div style={styles.authSection}>
        {user ? (
          <div style={styles.profileWrapper}>
            <div style={styles.profileTrigger} onClick={() => setShowDropdown(!showDropdown)}>
              <FaUserCircle size={24} color="#f97316" />
              <span style={styles.userName}>{user.displayName || "Aiman Rao"}</span>
              <FaCaretDown size={14} color="#333" />
            </div>
            {showDropdown && (
              <div style={styles.dropdown}>
                <div style={styles.dropdownItem} onClick={() => navigate('/profile')}>My Profile</div>
                <div style={styles.logoutItem} onClick={handleLogout}>Logout</div>
              </div>
            )}
          </div>
        ) : (
          <div style={styles.guestButtons}>
            <button style={styles.registerBtn} onClick={() => navigate('/login')}>Register</button>
            <button style={styles.signupBtn} onClick={() => navigate('/signup')}>Sign Up</button>
          </div>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '10px 60px', 
    backgroundColor: '#fff', // Pure White for professional look
    borderBottom: '1px solid #eee',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    width: '100%',
    boxSizing: 'border-box'
  },
  logoSection: { display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '10px' },
  logoImg: { width: '45px', height: '45px', objectFit: 'contain' },
  brandName: { 
    fontSize: '22px', 
    fontWeight: 'bold', 
    color: '#f97316' 
  },
  navLinks: { display: 'flex', gap: '35px' },
  link: { textDecoration: 'none', fontSize: '15px', transition: '0.3s' },
  authSection: { position: 'relative' },
  guestButtons: { display: 'flex', gap: '10px' },
  registerBtn: { border: '1px solid #f97316', background: 'transparent', padding: '6px 15px', borderRadius: '20px', color: '#f97316', cursor: 'pointer', fontSize: '14px' },
  signupBtn: { background: '#f97316', color: '#fff', border: 'none', padding: '6px 15px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' },
  profileWrapper: { position: 'relative' },
  profileTrigger: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
  userName: { fontWeight: 'bold', color: '#333', fontSize: '14px' },
  dropdown: { 
    position: 'absolute', 
    top: '140%', 
    right: 0, 
    width: '140px', 
    backgroundColor: '#fff', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)', 
    borderRadius: '8px',
    overflow: 'hidden'
  },
  dropdownItem: { padding: '12px 15px', cursor: 'pointer', fontSize: '14px', borderBottom: '1px solid #eee', transition: '0.2s' },
  logoutItem: { padding: '12px 15px', cursor: 'pointer', fontSize: '14px', color: '#f44336', fontWeight: 'bold' }
};

export default Navbar;