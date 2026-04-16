import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const theme = {
  orange: "#FF6B35",
  dark: "#2C3E50",
  peach: "#fbc9b4",
  lightBg: "#fdf8f5"
};

const styles = {
  // ... (Aapke purane styles yahan rahein ge)
  hero: { position: "relative", height: "85vh", width: "100%", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" },
  heroImage: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", transition: "opacity 1.5s ease-in-out", zIndex: -2 },
  overlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.4)", zIndex: -1 },
  heroContent: { textAlign: "center", color: "white", zIndex: 1, maxWidth: "800px", padding: "0 20px" },
  heroTitle: { fontSize: "48px", fontWeight: "bold", marginBottom: "30px", fontFamily: "'Georgia', serif" },
  btnOrange: { padding: "15px 35px", background: theme.orange, color: "white", border: "none", fontSize: "16px", cursor: "pointer", textTransform: "uppercase", fontWeight: "600", textDecoration: "none", borderRadius: "5px", display: "inline-block" },
  arrow: { position: "absolute", top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.3)", color: "white", border: "none", padding: "15px", cursor: "pointer", fontSize: "20px", zIndex: 10, borderRadius: "50%" },
  dotsContainer: { position: "absolute", bottom: "30px", display: "flex", gap: "10px", zIndex: 10 },
  dot: { width: "12px", height: "12px", borderRadius: "50%", border: "none", cursor: "pointer", transition: "0.3s" },
  welcomeSection: { padding: "80px 20px", textAlign: "center", maxWidth: "1000px", margin: "0 auto" },
  welcomeTitle: { fontSize: "34px", color: theme.orange, fontWeight: "bold", marginBottom: "20px" }, 
  welcomePara: { fontSize: "18px", color: "#666", lineHeight: "1.8", fontFamily: "sans-serif" },
  howSection: { padding: "80px 20px", textAlign: "center", backgroundColor: "#fff" },
  mainHeading: { fontSize: "42px", color: theme.orange, marginBottom: "60px", fontFamily: "'Georgia', serif" },
  grid: { display: "flex", justifyContent: "center", gap: "30px", flexWrap: "nowrap", maxWidth: "1400px", margin: "0 auto" },
  card: { flex: "1", minWidth: "350px", maxWidth: "420px", height: "550px", border: "1px solid #f0f0f0", borderRadius: "12px", backgroundColor: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 8px 25px rgba(0,0,0,0.06)" },
  imageBox: { height: "340px", width: "100%", backgroundColor: theme.lightBg, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "0px" },
  cardImgFull: { width: "100%", height: "100%", objectFit: "cover" },
  bubble: { backgroundColor: "white", padding: "15px", borderRadius: "10px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", marginBottom: "20px", width: "80%", fontSize: "14px", color: "#555", lineHeight: "1.4", textAlign: "center", position: "relative" },
  bubbleTail: { position: "absolute", bottom: "-10px", left: "50%", transform: "translateX(-50%)", width: "0", height: "0", borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "10px solid white" },
  cardLogo: { width: "150px", height: "auto", objectFit: "contain" },
  numberBadge: { position: "absolute", bottom: "0", left: "0", backgroundColor: theme.peach, color: "#333", padding: "15px 30px", fontSize: "28px", fontWeight: "bold", zIndex: 2 },
  footer: { padding: "30px 20px", textAlign: "center" },
  footerHeading: { fontSize: "24px", color: theme.dark, fontWeight: "600", fontFamily: "'Georgia', serif", marginBottom: "12px" },
  footerText: { fontSize: "16px", color: "#888", lineHeight: "1.6" },

  // --- NAYE STORIES STYLES ---
  storiesSection: { padding: "60px 20px", textAlign: "center", backgroundColor: "#fff" },
  storyGrid: { 
    display: "grid", 
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
    gap: "25px", 
    maxWidth: "1200px", 
    margin: "40px auto" 
  },
  storyCard: { 
    textAlign: "left", 
    backgroundColor: "#fff", 
    borderRadius: "10px", 
    overflow: "hidden", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)" 
  },
  storyImg: { width: "100%", height: "250px", objectFit: "cover" },
  storyTitle: { padding: "15px", fontSize: "16px", fontWeight: "600", color: "#333", lineHeight: "1.4" },
  moreBtn: { 
    padding: "12px 40px", 
    backgroundColor: theme.orange, 
    color: "white", 
    textDecoration: "none", 
    borderRadius: "5px", 
    fontWeight: "bold", 
    display: "inline-block",
    marginTop: "20px"
  }
};

const heroImages = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1920",
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1920"
];

// Sample Stories Data for Home Page
const homeStories = [
  { id: 1, title: "What to Expect During Your First Keratin Treatment", img: "https://paddiehairandmore.com/wp-content/uploads/2025/05/hwcw6swzmtlyeuzchxdu-2048x1080.webp" },
  { id: 2, title: "Hair Fall in Winter: Why It Happens and How to Stop It", img: "https://assets.unileversolutions.com/v1/135841603.jpg" },
  { id: 3, title: "What's The Difference Between BB and CC Cream?", img: "https://www.dailylifeforever52.in/cdn/shop/articles/CC-Cream.png?v=1721883818&width=1780" },
  { id: 4,  title: "Best Hand and Foot Whitening Cream in Pakistan",  img: "https://www.cosmicherbs.pk/cdn/shop/files/rn-image_picker_lib_temp_d2d0bb8a-312f-4c35-9808-a508d1dad577.png?v=1768056721&width=990" }, 
  { id: 5,  title: "Best Sunscreen Cream for Oily Skin – 2026 Guide",  img: "https://auragano.com/cdn/shop/articles/best_sunblock_for_face.png?v=1772139308&width=720" },
  { id: 6, title: "Cleanser vs Face Wash: What’s the Real Difference?",  img: "https://media.licdn.com/dms/image/v2/D4D12AQGtfKsyyLNV3A/article-cover_image-shrink_720_1280/B4DZXh9X1IGkAI-/0/1743252718021?e=2147483647&v=beta&t=M7XukZu56-Z12aMfMzDtg_ichiAPCNRZj40p6OJlMcU" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % heroImages.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      
      {/* 1. Hero Slider */}
      <div style={styles.hero}>
        {heroImages.map((img, index) => (
          <img key={index} src={img} alt="Banner" style={{ ...styles.heroImage, opacity: index === currentSlide ? 1 : 0 }} />
        ))}
        <div style={styles.overlay}></div>
        <button onClick={prevSlide} style={{ ...styles.arrow, left: "20px" }}>&#10094;</button>
        <button onClick={nextSlide} style={{ ...styles.arrow, right: "20px" }}>&#10095;</button>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Premium Beauty Services <br/> At Your Doorstep</h1>
          <Link to="/services" style={styles.btnOrange}>Book Appointment</Link>
        </div>
        <div style={styles.dotsContainer}>
          {heroImages.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} style={{ ...styles.dot, background: index === currentSlide ? theme.orange : "rgba(255,255,255,0.5)" }} />
          ))}
        </div>
      </div>

      {/* 2. Welcome Section */}
      <div style={styles.welcomeSection}>
        <h2 style={styles.welcomeTitle}>Professional Beauty Services at Home & Salon</h2>
        <p style={styles.welcomePara}>
          The ultimate in comfortable, convenient, and professional beauty salon services at home. 
          <strong> Parisa</strong> is a web-based solution providing women with high quality, hygienic, 
          and timely beauty services.
        </p>
      </div>

      {/* 3. HOW IT WORKS SECTION */}
      <section style={styles.howSection}>
        <h2 style={styles.mainHeading}>How Parisa Works?</h2>
        <div style={styles.grid}>
          {/* ... Cards 01, 02, 03 are here (same as your original code) ... */}
          <div style={styles.card}>
            <div style={styles.imageBox}>
               <img src="https://us-en-cdn.square.ncms.io/content/uploads/2022/10/Zz1iZWE0MDdmMjcyZmIxMWVjOTQyMGUyNmEyZGExNzEzYg__.jpeg" alt="Step 1" style={styles.cardImgFull} />
               <div style={styles.numberBadge}>01</div>
            </div>
            <div style={styles.footer}>
              <h3 style={styles.footerHeading}>Explore & Choose</h3>
              <p style={styles.footerText}>Browse our wide range of services and pick what suits you best.</p>
            </div>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.imageBox, padding: "20px" }}>
              <div style={styles.bubble}>Your requested services have been booked successfully.<div style={styles.bubbleTail}></div></div>
              <img src="https://parisabeauty.simplybook.me/uploads/parisabeauty/image_files/preview/5af8e95f073f5fd0f441525ccea4de40.png" alt="Parisa Logo" style={styles.cardLogo} />
              <div style={styles.numberBadge}>02</div>
            </div>
            <div style={styles.footer}>
              <h3 style={styles.footerHeading}>Book Online</h3>
              <p style={styles.footerText}>Select date and time for home visit or salon appointment.</p>
            </div>
          </div>
          <div style={styles.card}>
            <div style={styles.imageBox}>
              <img src="https://gdm-catalog-fmapi-prod.imgix.net/ProductLogo/0bb9e4f6-913a-42d6-98ef-b5c7f56498c0.png" alt="Rate" style={{ width: "100%", height: "100%", objectFit: "contain", padding: "45px", backgroundColor: theme.lightBg }} />
              <div style={styles.numberBadge}>03</div>
            </div>
            <div style={styles.footer}>
              <h3 style={styles.footerHeading}>Rate Our Services</h3>
              <p style={styles.footerText}>Enjoy your service and share your feedback with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STORIES SECTION (NEW) */}
      <section style={styles.storiesSection}>
        <h2 style={styles.mainHeading}>Beauty Stories & Tips</h2>
        <div style={styles.storyGrid}>
          {homeStories.map((story) => (
            <div key={story.id} style={styles.storyCard}>
              <img src={story.img} alt={story.title} style={styles.storyImg} />
              <div style={styles.storyTitle}>{story.title}</div>
            </div>
          ))}
        </div>
        <Link to="/stories" style={styles.moreBtn}>More Stories</Link>
      </section>

    </div>
  );
}