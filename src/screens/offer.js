import React, { useState, useEffect } from "react";
import { db } from "../firebase/firebase"; 
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom"; // Navigation ke liye import

const theme = {
  orange: "#FF6B35",
  dark: "#2C3E50",
  lightBg: "#fdf8f5",
  yellow: "#ffcc66" 
};

const Offers = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Hook initialize karein

  useEffect(() => {
    const getData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "Products"));
        const list = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .filter(item => {
            const isOnSale = item.onSale === true || item.onSale === "True";
            const isServiceOffer = item.category === "Service" && (item.onOffer === true || item.onOffer === "True");
            return isOnSale || isServiceOffer;
          });
        
        setItems(list);
        setLoading(false);
      } catch (err) {
        console.error("Firebase Error:", err);
        setLoading(false);
      }
    };
    getData();
  }, []);

  // --- BOOKING CLICK HANDLER ---
  const handleBooking = (item) => {
    // Ye aapki dark theme wali "Booking" screen par bhejega
    // Hum 'serviceData' ke naam se state bhej rahe hain kyunke aapki Booking screen wahi read karti hai
    navigate(`/booking/${item.id}`, { state: { serviceData: item } });
  };

  const parseSubService = (str) => {
    if (typeof str !== 'string') return { title: str, price: "0" };
    const parts = str.split(',');
    const title = parts[0]?.split(':')[1]?.trim() || "Service";
    const price = parts[1]?.split(':')[1]?.trim() || "0";
    return { title, price };
  };

  if (loading) return <div style={styles.loader}>Loading Deals...</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.mainHeading}>Special Offers & Deals</h2>
      <div style={styles.grid}>
        {items.map((item) => {
          const isDeal = item.subServices && item.subServices.length > 0;
          const displayPrice = parseInt(item.price) || 0;
          const fakeOldPrice = displayPrice + 500; 

          if (item.category === "Service") {
            return (
              <div key={item.id} style={styles.posterCard}>
                <div style={styles.posterImageBox}>
                  <img src={item.image} alt={item.name} style={styles.img} />
                  <div style={styles.posterOverlay}>PARIS SALON</div>
                </div>
                <div style={styles.posterBody}>
                  <div style={styles.blackBadge}>DEAL NO: {item.dealNo || "1"}</div>
                  <h3 style={styles.posterPriceText}>
                    Only ON: <span style={{color: '#000'}}>Rs. {displayPrice}</span>
                  </h3>
                  
                  <div style={styles.posterListArea}>
                    {item.subServices && item.subServices.map((sub, i) => (
                      <p key={i} style={styles.posterItem}>• {parseSubService(sub).title}</p>
                    ))}
                  </div>

                  <div style={styles.posterFooter}>
                    <p style={{margin: 0, fontWeight: 'bold', fontStyle: 'italic', fontSize: '13px'}}>
                      Enjoy a Fabulous New Look!
                    </p>
                    <p style={{fontSize: '10px', marginTop: '5px', color: '#333'}}>
                      Lodhran: 0304-8877374
                    </p>
                  </div>
                  
                  {/* Click Event Added */}
                  <button 
                    onClick={() => handleBooking(item)} 
                    style={styles.posterBtn}
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={item.id} style={isDeal ? styles.dealCard : styles.simpleCard}>
              <div style={styles.imageBox}>
                <img src={item.image} alt={item.name} style={styles.img} />
                {isDeal && <div style={styles.dealTag}>DEAL NO: {item.dealNo}</div>}
              </div>

              <div style={styles.cardBody}>
                <h3 style={isDeal ? styles.dealTitle : styles.simpleTitle}>{item.name}</h3>
                
                <div style={styles.listArea}>
                  {isDeal ? (
                    item.subServices.map((sub, i) => {
                      const data = parseSubService(sub);
                      return (
                        <div key={i} style={styles.subRow}>
                          <span style={styles.yellowText}>✔ {data.title}</span>
                          <span style={styles.whiteText}>:{data.price}</span>
                        </div>
                      );
                    })
                  ) : (
                    <>
                      <p style={styles.simpleDesc}>• Professional Salon Treatment</p>
                      <p style={styles.simpleDesc}>• High Quality Beauty Products</p>
                    </>
                  )}
                </div>

                <div style={styles.priceContainer}>
                  {!isDeal && <span style={styles.oldPriceText}>Rs. {fakeOldPrice}</span>}
                  <span style={isDeal ? styles.dealNewPrice : styles.simpleNewPrice}>
                    Rs. {displayPrice}
                  </span>
                </div>

                {/* Click Event Added */}
                <button 
                  onClick={() => handleBooking(item)} 
                  style={styles.orangeBtn}
                >
                  BOOK APPOINTMENT
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Styles same as before
const styles = {
  container: { padding: '40px 20px', backgroundColor: '#fdf8f5', minHeight: '100vh' },
  mainHeading: { textAlign: 'center', color: theme.orange, fontSize: '32px', marginBottom: '30px', fontFamily: 'serif' },
  grid: { display: 'flex', flexWrap: 'wrap', gap: '25px', justifyContent: 'center' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  dealCard: { width: '280px', backgroundColor: '#1a1a1a', borderRadius: '12px', overflow: 'hidden', color: '#fff', display: 'flex', flexDirection: 'column' },
  simpleCard: { width: '280px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  imageBox: { height: '160px', width: '100%', position: 'relative' },
  dealTag: { position: 'absolute', top: '10px', left: '0', background: theme.orange, color: '#fff', padding: '4px 12px', fontSize: '12px', fontWeight: 'bold', borderTopRightRadius: '8px' },
  cardBody: { padding: '15px', flexGrow: 1, display: 'flex', flexDirection: 'column' },
  dealTitle: { color: theme.orange, fontSize: '18px', borderBottom: '1px solid #333', paddingBottom: '8px', marginBottom: '8px' },
  simpleTitle: { color: '#333', fontSize: '18px', marginBottom: '8px', fontWeight: 'bold' },
  listArea: { marginBottom: '12px', minHeight: '50px' },
  subRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' },
  yellowText: { color: '#f1c40f' },
  whiteText: { color: '#fff' },
  simpleDesc: { color: '#777', fontSize: '12px', margin: '2px 0' },
  priceContainer: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' },
  oldPriceText: { color: theme.orange, textDecoration: 'line-through', fontSize: '13px' },
  simpleNewPrice: { color: '#000', fontWeight: 'bold', fontSize: '18px' },
  dealNewPrice: { color: '#fff', fontWeight: 'bold', fontSize: '18px' },
  orangeBtn: { width: '100%', padding: '10px', backgroundColor: theme.orange, border: 'none', borderRadius: '5px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px', textTransform: 'uppercase' },
  posterCard: { width: '290px', backgroundColor: theme.yellow, borderRadius: '15px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' },
  posterImageBox: { height: '180px', width: '100%', position: 'relative' },
  posterOverlay: { position: 'absolute', bottom: 0, width: '100%', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: '#fff', fontSize: '14px', padding: '10px', textAlign: 'center', fontWeight: 'bold' },
  posterBody: { padding: '20px', textAlign: 'center' },
  blackBadge: { backgroundColor: '#000', color: '#fff', padding: '5px 15px', borderRadius: '4px', display: 'inline-block', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px' },
  posterPriceText: { color: '#d32f2f', fontSize: '22px', fontWeight: 'bold', margin: '10px 0' },
  posterListArea: { textAlign: 'left', margin: '15px 0', minHeight: '80px', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '10px' },
  posterItem: { fontSize: '14px', fontWeight: 'bold', color: '#222', margin: '5px 0' },
  posterFooter: { marginBottom: '15px' },
  posterBtn: { width: '100%', padding: '12px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', transition: '0.3s' },
  loader: { textAlign: 'center', marginTop: '100px', fontSize: '20px', color: theme.orange }
};

export default Offers;