import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const BookingScreen = () => {
  const location = useLocation();
  
  // Data check karein, agar na mile toh empty object rakhein
  const service = location.state?.service;

  const [selectedSub, setSelectedSub] = useState(service?.subServices[0] || null);
  const [locationType, setLocationType] = useState('salon');
  const [contactType, setContactType] = useState('whatsapp');
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("form");

  if (!service) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Service data not found!</h2>;

  const total = locationType === 'home' ? selectedSub.price + 500 : selectedSub.price;

  if (status === "pending") {
    return (
      <div style={styles.pendingContainer}>
        <div style={styles.badge}>Status: PENDING ⏳</div>
        <h2>Request Sent!</h2>
        <p>Aapki booking pending hai, hum jald raabta karenge.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Dynamic Header (Orange Theme) */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>{service.name}</h1>
      </div>

      <div style={styles.formBody}>
        {/* Sub-Service Dropdown */}
        <label style={styles.label}>Choose Service Type</label>
        <select 
          style={styles.input}
          onChange={(e) => setSelectedSub(service.subServices.find(s => s.name === e.target.value))}
        >
          {service.subServices.map((s, i) => (
            <option key={i} value={s.name}>{s.name} - Rs. {s.price}</option>
          ))}
        </select>

        {/* Home/Salon Toggle */}
        <label style={styles.label}>Location</label>
        <div style={styles.row}>
          <button 
            style={{ ...styles.toggleBtn, background: locationType === 'salon' ? '#FF8C00' : '#fff', color: locationType === 'salon' ? '#fff' : '#666' }}
            onClick={() => setLocationType('salon')}
          >At Salon</button>
          <button 
            style={{ ...styles.toggleBtn, background: locationType === 'home' ? '#FF8C00' : '#fff', color: locationType === 'home' ? '#fff' : '#666' }}
            onClick={() => setLocationType('home')}
          >At Home</button>
        </div>

        {/* Contact Method */}
        <label style={styles.label}>Contact Me Via:</label>
        <div style={styles.row}>
          <button 
            style={{ ...styles.toggleBtn, borderColor: contactType === 'whatsapp' ? '#FF8C00' : '#ddd' }}
            onClick={() => setContactType('whatsapp')}
          >WhatsApp</button>
          <button 
            style={{ ...styles.toggleBtn, borderColor: contactType === 'call' ? '#FF8C00' : '#ddd' }}
            onClick={() => setContactType('call')}
          >Direct Call</button>
        </div>

        <input 
          style={styles.input} 
          placeholder="Apna Number Likhein..." 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
        />

        {/* Price Summary */}
        <div style={styles.priceBox}>
          <p>Base: Rs. {selectedSub.price}</p>
          {locationType === 'home' && <p>Home Delivery: + Rs. 500</p>}
          <h3 style={{ color: '#2ecc71' }}>Total: Rs. {total}</h3>
        </div>

        <button style={styles.confirmBtn} onClick={() => setStatus('pending')}>Confirm Booking</button>
      </div>
    </div>
  );
};

// ORANGE THEME STYLES
const styles = {
  container: { maxWidth: '450px', margin: 'auto', boxShadow: '0 0 20px #ddd', borderRadius: '15px', overflow: 'hidden', fontFamily: 'Arial' },
  header: { background: '#FF8C00', padding: '30px', textAlign: 'center', color: '#fff' },
  headerTitle: { fontSize: '35px', margin: 0, fontWeight: '900' },
  formBody: { padding: '20px' },
  label: { display: 'block', fontWeight: 'bold', margin: '15px 0 5px', color: '#444' },
  input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' },
  row: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' },
  toggleBtn: { flex: '0.48', padding: '10px', border: '1px solid #FF8C00', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  priceBox: { background: '#FFF3E0', padding: '15px', borderRadius: '10px', marginTop: '20px' },
  confirmBtn: { width: '100%', padding: '15px', background: '#FF8C00', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px' },
  pendingContainer: { textAlign: 'center', padding: '100px 20px' },
  badge: { background: '#FFA500', color: '#fff', padding: '10px 20px', borderRadius: '20px', display: 'inline-block' }
};

export default BookingScreen;