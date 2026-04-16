import React, { useState } from 'react';
import { auth, db } from '../firebase/firebase';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    
    // Password check
    if (password !== confirmPassword) {
      alert("Passwords match nahi ho rahe!");
      return;
    }

    if (!termsAccepted) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    try {
      // 1. Account Create karna
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("User create ho gaya:", user.uid);

      // 2. Name update karna
      const fullName = `${firstName} ${lastName}`;
      await updateProfile(user, { displayName: fullName });
      
      // 3. Email Verification Link bhejna
      await sendEmailVerification(user);
      console.log("Verification email bhej di gayi hai.");

      // 4. Firestore mein data save karna
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: fullName,
        email: email,
        createdAt: new Date(),
        isVerified: false
      });

      // 5. SUCCESS MESSAGE
      alert("Mubarak ho! Account ban gaya hai. Apni Email check karein aur link par click karke account verify karein.");
      
      navigate('/login'); 
    } catch (error) {
      // Error handling logic
      console.error("Signup Error:", error.code);
      if (error.code === 'auth/invalid-email') {
        alert("Email ka format sahi nahi hai!");
      } else if (error.code === 'auth/email-already-in-use') {
        alert("Yeh email pehle se register hai.");
      } else if (error.code === 'auth/weak-password') {
        alert("Password kam az kam 6 characters ka hona chahiye.");
      } else {
        alert("Error: " + error.message);
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4ZtY9Zefi8CGx025AkuqQ6hdSGBT0nefHQ&s" alt="Logo" style={styles.logo} />
        <h1 style={styles.brandName}>PARISA SALON</h1>
      </div>

      <div style={styles.card}>
        <div style={styles.tabs}>
          <Link to="/login" style={styles.inactiveTab}>Sign In</Link>
          <div style={styles.activeTab}>Sign Up</div>
        </div>

        <div style={styles.formContainer}>
          <form onSubmit={handleSignup}>
            <input type="text" placeholder="First Name" style={styles.input} onChange={(e) => setFirstName(e.target.value)} required />
            <input type="text" placeholder="Last Name" style={styles.input} onChange={(e) => setLastName(e.target.value)} required />
            <input type="email" placeholder="Email Address" style={styles.input} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" style={styles.input} onChange={(e) => setPassword(e.target.value)} required />
            <input type="password" placeholder="Verify Password" style={styles.input} onChange={(e) => setConfirmPassword(e.target.value)} required />
            
            <div style={styles.actionRow}>
              <label style={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={termsAccepted} 
                  onChange={(e) => setTermsAccepted(e.target.checked)} 
                  style={{marginRight: '8px'}} 
                /> 
                Accept Terms & Conditions
              </label>

              <button type="submit" style={styles.arrowBtn}>
                <FaArrowRight />
              </button>
            </div>
          </form>

          <button onClick={() => navigate('/')} style={styles.guestBtn}>
            Continue as guest User
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#fff' },
  headerSection: { textAlign: 'center', marginBottom: '10px' },
  logo: { width: '85px', height: '85px', borderRadius: '50%' },
  brandName: { fontSize: '26px', fontWeight: 'bold', color: '#333' },
  card: { width: '400px', backgroundColor: '#fff', borderRadius: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', overflow: 'hidden' },
  tabs: { display: 'flex' },
  activeTab: { flex: 1, padding: '18px', textAlign: 'center', backgroundColor: '#42bdf4', color: '#fff', fontWeight: 'bold' },
  inactiveTab: { flex: 1, padding: '18px', textAlign: 'center', backgroundColor: '#fff', color: '#bbb', textDecoration: 'none' },
  formContainer: { padding: '30px 40px' },
  input: { width: '100%', padding: '15px', margin: '8px 0', borderRadius: '12px', border: 'none', backgroundColor: '#f1f1f1' },
  actionRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' },
  checkboxLabel: { fontSize: '12px', color: '#666' },
  arrowBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', width: '50px', height: '50px', borderRadius: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  guestBtn: { width: '100%', padding: '15px', backgroundColor: '#8e95a1', color: '#fff', borderRadius: '12px 12px 30px 30px', marginTop: '25px', border: 'none', cursor: 'pointer' }
};

export default Signup;