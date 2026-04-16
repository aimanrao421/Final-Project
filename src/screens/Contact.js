import React, { useState } from 'react';
import { db } from '../firebase/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    issueType: '',
    subject: '',
    message: '',
    contactMethod: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "contactMessages"), {
        ...formData,
        timestamp: serverTimestamp()
      });
      alert("Message Sent! Hamari team jald aap se rabta karegi.");
      setFormData({ fullName: '', issueType: '', subject: '', message: '', contactMethod: '' });
    } catch (error) {
      alert("Error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <h1 style={{color: '#f97316'}}>Contact Us</h1>
        <p style={styles.subText}>
          Have questions? Please send our friendly support team a message via our handy contact form. 
          Your feedback helps us work better for you.
        </p>
      </div>

      <div style={styles.mainLayout}>
        {/* Left Side: Contact Form */}
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <div style={styles.inputGroup}>
            <label>Full Name</label>
            <input 
              type="text" 
              required 
              style={styles.input} 
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Nature of the Issue?</label>
            <select 
              required 
              style={styles.input}
              value={formData.issueType}
              onChange={(e) => setFormData({...formData, issueType: e.target.value})}
            >
              <option value="">—Please choose an option—</option>
              <option value="Suggestion">Suggestion</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Complaint">Complaint</option>
              <option value="Feature Request">Feature Request</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label>Subject</label>
            <input 
              type="text" 
              required 
              style={styles.input}
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Message</label>
            <textarea 
              required 
              style={{...styles.input, height: '100px'}}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>

          <div style={styles.inputGroup}>
            <label>How would you like to be contacted?</label>
            <select 
              required 
              style={styles.input}
              value={formData.contactMethod}
              onChange={(e) => setFormData({...formData, contactMethod: e.target.value})}
            >
              <option value="">—Please choose an option—</option>
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>
          </div>

          <p style={{fontSize: '12px', color: '#666'}}>All fields are mandatory!</p>
          <button disabled={loading} type="submit" style={styles.submitBtn}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Right Side: Contact Details */}
        <div style={styles.infoSection}>
          <div style={styles.infoCard}>
            <h3>Visit Us</h3>
            <p>Parisa Salon, Super Chowk,<br/> Lodhran City, Punjab.</p>
          </div>
          
          <div style={styles.infoCard}>
            <h3>Call or WhatsApp</h3>
            <p style={{fontWeight: 'bold', color: '#f97316'}}>+92 320 8704437</p>
          </div>

          <div style={styles.infoCard}>
            <h3>Email Support</h3>
            <p>aimanrao421@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '1000px', margin: '40px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' },
  header: { textAlign: 'center', marginBottom: '40px' },
  subText: { color: '#666', lineHeight: '1.6', maxWidth: '600px', margin: '10px auto' },
  mainLayout: { display: 'flex', flexWrap: 'wrap', gap: '40px' },
  formCard: { flex: 2, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '15px' },
  infoSection: { flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' },
  submitBtn: { background: '#f97316', color: '#fff', border: 'none', padding: '15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' },
  infoCard: { padding: '20px', background: '#fff5ed', borderRadius: '12px', borderLeft: '5px solid #f97316' }
};

export default Contact;