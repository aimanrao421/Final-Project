import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { Link } from "react-router-dom";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const snap = await getDocs(collection(db, "Service"));
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setServices(data);
      } catch (e) {
        console.error("Firebase Error:", e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      {/* --- Exactly Match with Contact Us Style --- */}
      <div style={styles.header}>
        <h1 style={styles.mainHeader}>Female Services</h1>
        <p style={styles.subText}>
          What’s your mood today? Pick a service and get relaxed. 
          Your feedback helps us continue to work better for you.
        </p>
      </div>
      
      {loading ? (
        <div style={styles.loader}>Loading services...</div>
      ) : (
        <div style={styles.grid}>
          {services.map((s) => (
            <div key={s.id} style={styles.card}>
              <div style={styles.imageBox}>
                <img 
                  src={s.image || "https://via.placeholder.com/400"} 
                  alt={s.name} 
                  style={styles.img} 
                />
              </div>

              <div style={styles.contentBox}>
                <h3 style={styles.serviceTitle}>{s.name}</h3>
                <p style={styles.description}>
                  {s.description || "Professional salon services tailored for you at your doorstep."}
                </p>
                
                <Link to={`/service-details/${s.id}`} style={{textDecoration: 'none'}}>
                  <button className="more-info-btn" style={styles.button}>
                    More Info
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .more-info-btn:hover { background-color: #f97316 !important; transform: scale(1.05); }
      `}</style>
    </div>
  );
}

const styles = {
  // Container match with Contact Page
  container: { 
    maxWidth: '1000px', 
    margin: '40px auto', 
    padding: '0 20px', 
    fontFamily: 'Arial, sans-serif' 
  },

  header: { 
    textAlign: 'center', 
    marginBottom: '40px' 
  },

  // FIXED: Font weight and size matched with image_0851d0.png
  mainHeader: { 
    fontSize: '32px', 
    color: '#f97316', 
    fontWeight: '700', // Balanced bold, not extra thick
    marginBottom: '10px' 
  },

  // FIXED: Color and line height matched with image_0932d7.png
  subText: { 
    color: '#666', 
    lineHeight: '1.6', 
    maxWidth: '600px', 
    margin: '10px auto',
    fontSize: '16px'
  },

  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
    gap: '30px',
    marginTop: '20px'
  },
  card: { position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px' },
  imageBox: { width: '100%', height: '250px', borderRadius: '15px', overflow: 'hidden' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  contentBox: { 
    width: '85%', 
    backgroundColor: '#ffffff', 
    marginTop: '-60px', 
    padding: '25px 15px', 
    textAlign: 'center', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    borderRadius: '12px',
    zIndex: 2,
    border: '1px solid #eee'
  },
  serviceTitle: { color: '#333', fontSize: '20px', marginBottom: '10px', fontWeight: '600' },
  description: { color: '#7f8c8d', fontSize: '14px', marginBottom: '20px', minHeight: '50px' },
  button: { backgroundColor: '#333', color: '#fff', padding: '10px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  loader: { textAlign: 'center', padding: '50px', color: '#f97316' }
};