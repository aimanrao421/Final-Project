import React from 'react';
import { FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

const OfferCard = () => {
  const dealInfo = {
    title: "Reforma Ladies Salon",
    dealNumber: "Deal NO:1",
    price: "1000",
    services: [
      "Whitning Facial",
      "Hand & Foot Skin Polish",
      "Eye Brows & Uper lips Threading"
    ],
    address: "Kehror Pacca Road Near PSO Filling Station Lodhran",
    phone: "0304-8877374"
  };

  return (
    <div style={styles.cardContainer}>
      {/* Header Image Area */}
      <div style={styles.imageHeader}>
        <div style={styles.overlay}>
          <h2 style={styles.salonName}>{dealInfo.title}</h2>
        </div>
      </div>

      {/* Content Area */}
      <div style={styles.content}>
        <div style={styles.dealBadge}>{dealInfo.dealNumber}</div>
        <h3 style={styles.priceTag}>Only ON: <span style={{color: '#000'}}>{dealInfo.price}</span></h3>
        
        <ul style={styles.serviceList}>
          {dealInfo.services.map((item, index) => (
            <li key={index} style={styles.serviceItem}>• {item}</li>
          ))}
        </ul>

        <div style={styles.infoBox}>
          <p style={styles.tagline}>Enjoy a Fabulous New Look!</p>
          <p style={styles.subTagline}>Schedule Your Appointment!</p>
          
          <div style={styles.addressSection}>
            <FaMapMarkerAlt style={{color: '#f97316', marginTop: '3px'}} />
            <p style={styles.addressText}>{dealInfo.address}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionArea}>
          <a href={`tel:${dealInfo.phone}`} style={styles.callBtn}>
            <FaPhoneAlt /> Call Now
          </a>
          <a 
            href={`https://wa.me/${dealInfo.phone.replace(/-/g, '')}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.whatsappBtn}
          >
            <FaWhatsapp size={20} /> {dealInfo.phone}
          </a>
        </div>
      </div>
    </div>
  );
};

const styles = {
  cardContainer: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#fff',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
    margin: '20px auto'
  },
  imageHeader: {
    height: '200px',
    backgroundImage: 'url("https://img.freepik.com/free-photo/beauty-spa_144627-46200.jpg")', // Aap apni image ka link yahan dal sakti hain
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative'
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: '20px',
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
    color: '#fff'
  },
  salonName: { margin: 0, fontSize: '22px', fontWeight: 'bold' },
  content: { padding: '20px', backgroundColor: '#ffcc66' }, // Image jaisa yellow/orange background
  dealBadge: {
    backgroundColor: '#000',
    color: '#fff',
    display: 'inline-block',
    padding: '5px 15px',
    borderRadius: '5px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  priceTag: { fontSize: '20px', fontWeight: 'bold', margin: '10px 0' },
  serviceList: { listStyle: 'none', padding: 0, margin: '15px 0' },
  serviceItem: { fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#333' },
  infoBox: { textAlign: 'center', marginTop: '20px', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '15px' },
  tagline: { fontStyle: 'italic', margin: 0, fontWeight: 'bold' },
  subTagline: { fontSize: '12px', margin: '5px 0 15px' },
  addressSection: { display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'flex-start', marginBottom: '15px' },
  addressText: { fontSize: '11px', margin: 0, color: '#444', lineHeight: '1.4' },
  actionArea: { display: 'flex', flexDirection: 'column', gap: '10px' },
  whatsappBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    backgroundColor: '#25D366',
    color: '#fff',
    padding: '12px',
    borderRadius: '30px',
    textDecoration: 'none',
    fontWeight: 'bold'
  },
  callBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    backgroundColor: '#000',
    color: '#fff',
    padding: '12px',
    borderRadius: '30px',
    textDecoration: 'none',
    fontWeight: 'bold'
  }
};

export default OfferCard;