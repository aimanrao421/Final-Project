import React, { useState } from 'react';
import { auth } from '../firebase/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset link sent to your email!");
      navigate('/login'); // Link bhejne ke baad wapas login par
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4ZtY9Zefi8CGx025AkuqQ6hdSGBT0nefHQ&s" alt="Logo" style={styles.logo} />
        <h1 style={styles.brandName}>PARISA SALON</h1>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>Reset Password</h2>
        <p style={styles.subtitle}>Enter your email to receive a reset link</p>
        
        <form onSubmit={handleReset} style={styles.form}>
          <input 
            type="email" 
            placeholder="Enter your Email" 
            style={styles.input} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          
          <div style={styles.buttonRow}>
            <button onClick={() => navigate('/login')} style={styles.backBtn}>Back to Login</button>
            <button type="submit" style={styles.arrowBtn}>
              <FaArrowRight />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#fff' },
  headerSection: { textAlign: 'center', marginBottom: '20px' },
  logo: { width: '85px', height: '85px', borderRadius: '50%' },
  brandName: { fontSize: '26px', fontWeight: 'bold', color: '#333' },
  card: { width: '400px', padding: '40px', backgroundColor: '#fff', borderRadius: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', textAlign: 'center' },
  title: { fontSize: '22px', color: '#42bdf4', marginBottom: '10px' },
  subtitle: { fontSize: '14px', color: '#888', marginBottom: '25px' },
  input: { width: '100%', padding: '15px', borderRadius: '12px', border: 'none', backgroundColor: '#f1f1f1', outline: 'none', marginBottom: '20px' },
  buttonRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  backBtn: { background: 'none', border: 'none', color: '#f97316', fontWeight: 'bold', cursor: 'pointer' },
  arrowBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', width: '50px', height: '50px', borderRadius: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }
};

export default ForgotPassword;