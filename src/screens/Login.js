import React, { useState} from 'react';
import { auth, googleProvider } from '../firebase/firebase';
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  RecaptchaVerifier, 
  signInWithPhoneNumber 
} from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { FaArrowRight, FaGoogle } from 'react-icons/fa';

const Login = () => {
  const [identifier, setIdentifier] = useState(''); // Email ya Phone ke liye
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const navigate = useNavigate();

  // 1. Recaptcha Setup (Phone Auth ke liye zaroori hai)
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          console.log("Recaptcha verified");
        }
      });
    }
  };

  // 2. Phone Login Logic
  const handlePhoneSignIn = async () => {
    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;
    try {
      // Phone number format check (e.g., +923001234567)
      const confirmationResult = await signInWithPhoneNumber(auth, identifier, appVerifier);
      window.confirmationResult = confirmationResult;
      setIsOtpSent(true);
      alert("OTP aapke phone par bhej diya gaya hai!");
    } catch (error) {
      alert("Phone login error: " + error.message);
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    }
  };

  // 3. OTP Verify Logic
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      await window.confirmationResult.confirm(otp);
      navigate('/');
    } catch (error) {
      alert("Galat OTP! Dubara koshish karein.");
    }
  };

  // 4. Email & General Login Logic
  const handleLogin = async (e) => {
    e.preventDefault();
    const isEmail = identifier.includes('@');

    if (isEmail) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, identifier, password);
        // Email Verification Check
        if (!userCredential.user.emailVerified) {
          alert("Pehle apni email verify karein! Inbox check karein.");
          await auth.signOut();
          return;
        }
        navigate('/');
      } catch (error) {
        alert("Email ya Password galat hai.");
      }
    } else {
      handlePhoneSignIn();
    }
  };

  // 5. Google Login Logic (With Error Handling)
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        navigate('/');
      }
    } catch (error) {
      console.error("Google Error:", error);
      if (error.code !== 'auth/popup-closed-by-user') {
        alert("Google Login mein masla aa raha hai. Dubara koshish karein.");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4ZtY9Zefi8CGx025AkuqQ6hdSGBT0nefHQ&s" alt="Logo" style={styles.bigLogo} />
        <h1 style={styles.brandName}>PARISA SALON</h1>
      </div>

      <div style={styles.card}>
        <div style={styles.tabs}>
          <div style={styles.activeTab}>Sign In</div>
          <Link to="/signup" style={styles.inactiveTab}>Sign Up</Link>
        </div>

        <div style={styles.formContainer}>
          {!isOtpSent ? (
            <form onSubmit={handleLogin}>
              <input 
                type="text" 
                placeholder="Email or Phone (+92...)" 
                style={styles.input} 
                onChange={(e) => setIdentifier(e.target.value)} 
                required 
              />
              <input 
                type="password" 
                placeholder="Password (for Email)" 
                style={styles.input} 
                onChange={(e) => setPassword(e.target.value)} 
              />
              <div style={styles.row}>
                <label style={styles.remember}>
                  <input type="checkbox" style={{marginRight: '5px'}} /> Remember me
                </label>
                <button type="submit" style={styles.arrowBtn}>
                  <FaArrowRight />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <input 
                type="text" 
                placeholder="Enter 6-digit OTP" 
                style={styles.input} 
                onChange={(e) => setOtp(e.target.value)} 
                required 
              />
              <button type="submit" style={styles.arrowBtn}>
                <FaArrowRight />
              </button>
            </form>
          )}

          <p onClick={() => navigate('/forgot-password')} style={styles.forgot}>Forgot Password?</p>
          
          <div style={styles.divider}><span>OR</span></div>

          <button onClick={handleGoogleLogin} style={styles.googleBtn}>
            <FaGoogle style={{marginRight: '10px', color: '#DB4437'}} /> Sign in with Google
          </button>

          <button onClick={() => navigate('/')} style={styles.guestBtn}>
            Continue as guest User
          </button>
        </div>
      </div>
      {/* Recaptcha Container (Invisible) */}
      <div id="recaptcha-container"></div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#fff' },
  headerSection: { textAlign: 'center', marginBottom: '10px' },
  bigLogo: { width: '90px', height: '90px', borderRadius: '50%', marginBottom: '5px' },
  brandName: { fontSize: '26px', fontWeight: 'bold', color: '#333', letterSpacing: '1px' },
  card: { width: '400px', backgroundColor: '#fff', borderRadius: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', overflow: 'hidden', marginTop: '20px' },
  tabs: { display: 'flex', width: '100%' },
  activeTab: { flex: 1, padding: '18px', textAlign: 'center', backgroundColor: '#42bdf4', color: '#fff', fontWeight: 'bold', fontSize: '16px' },
  inactiveTab: { flex: 1, padding: '18px', textAlign: 'center', backgroundColor: '#fff', color: '#bbb', fontWeight: 'bold', textDecoration: 'none', fontSize: '16px' },
  formContainer: { padding: '30px 40px' },
  input: { width: '100%', padding: '15px', margin: '10px 0', borderRadius: '12px', border: 'none', backgroundColor: '#f1f1f1', outline: 'none' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' },
  remember: { fontSize: '13px', color: '#666' },
  arrowBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', width: '50px', height: '50px', borderRadius: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px' },
  forgot: { textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#444', cursor: 'pointer' },
  divider: { textAlign: 'center', margin: '25px 0', borderBottom: '1px solid #eee', lineHeight: '0.1em' },
  googleBtn: { width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ddd', backgroundColor: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#555' },
  guestBtn: { width: '100%', padding: '15px', backgroundColor: '#8e95a1', color: '#fff', border: 'none', borderRadius: '12px 12px 30px 30px', fontWeight: 'bold', marginTop: '25px', cursor: 'pointer' }
};

export default Login;