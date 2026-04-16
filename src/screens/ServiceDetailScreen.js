import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase/firebase';
import { doc, getDoc } from 'firebase/firestore';

const serviceContent = {
  "Mackup": { 
    title: "Makeup",
    subtitle: "Sparkle and shine with our makeup line",
    theory: "Want smokey or shimmery eye makeup? Our stylist work their magic with their brushes to create the look that you desire!",
    theory2: "Your stylist will arrive at your home at the designated time and will ask where to set up her products and equipment. A comfortable chair next to a table with good lighting will be the ideal place for your service.",
    image: "https://as1.ftcdn.net/v2/jpg/03/86/31/68/1000_F_386316827_qvzLMs3oKqpHiFou9WHIgDpe2boP8xwo.jpg",
    faqs: [
      { q: "Do I need to provide products?", a: "No, our artists bring all professional products, brushes, and tools." },
      { q: "Is the quality same as salon?", a: "Yes, our trained artists use high-quality brands." }
    ]
  },
  "Waxing": {
    title: "Waxing Services",
    subtitle: "Get smooth and silky skin!",
    theory: "Our quick and professional waxing removes unwanted hair. The effects last for between 3-4 weeks, depending on the rate of hair growth.",
    theory2: "For best results, gently exfoliate your skin a day or two before waxing. On the day of your waxing session, avoid moisturizing as it will impact the wax’s grip!",
    image: "https://media.istockphoto.com/id/2169711878/photo/asian-female-hair-removal-herself.jpg?s=1024x1024&w=is&k=20&c=cX__4dczSxopGjrdbOzfNWzYvZM3snvNx6pgBGp0w-8=",
    faqs: [
      { q: "Is waxing painful?", a: "We use professional techniques to minimize discomfort." },
      { q: "How long does waxing last?", a: "Results typically last 3-4 weeks." }
    ]
  },
  "Facial": {
    title: "Facial Services",
    subtitle: "Rejuvenate your skin with our organic facials",
    theory: "Deep cleansing and organic masks for an instant glow. Our experts target acne, tan, and aging using premium kits tailored for your skin.",
    theory2: "Your professional will bring a steam machine and all necessary tools. Ensure a peaceful corner for a relaxing experience.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200",
    faqs: [
      { q: "Which facial is best for me?", a: "Our expert will analyze your skin type and recommend the perfect kit." }
    ]
  },
  "Hair Styling": {
    title: "Hair Styling Services",
    subtitle: "Your hair, your best accessory",
    theory: "From trendy haircuts to elegant updos, our hair experts are here to give you the perfect look for weddings or parties.",
    theory2: "We specialize in braids, curls, and sleek straight styles. We bring all high-end styling products with us.",
    image: "https://as2.ftcdn.net/v2/jpg/10/37/91/97/1000_F_1037919738_zJiR9aks5nJ39nRKRnIqL6XDbfk77IyI.jpg",
    faqs: [
      { q: "Do you provide hair accessories?", a: "We provide pins and sprays. For specific jewelry, please keep it ready." }
    ]
  },
  "Nails": {
    title: "Nail Services",
    subtitle: "Treat your hands and feet to luxury",
    theory: "Luxurious Mani-Pedi and nail art services at your doorstep. We clean, shape, and polish your nails to perfection.",
    theory2: "Our technicians bring sterilized tools and a wide range of gel colors. Just relax and let us pamper your hands and feet.",
    image: "https://media.istockphoto.com/id/1140436562/photo/spa-treatment-and-product-for-female-feet-and-foot-spa-foot-bath-in-bowl-with-tropical.jpg?s=1024x1024&w=is&k=20&c=93QUu0sy09bHfOnE9PR1xXs94p1Le6t7bCbQ51vEfNw=",
    faqs: [
      { q: "Are tools sterilized?", a: "Yes, we use medical-grade sterilization for every tool and client." }
    ]
  },
  "Massage": {
    title: "Massage Services",
    subtitle: "De-stress and relax with professional therapy",
    theory: "Professional massage therapies using aromatic oils to soothe sore muscles and calm your mind right in your comfort zone.",
    theory2: "Our trained therapists bring everything needed for a spa-like experience. Please drink plenty of water after your session.",
    image: "https://media.istockphoto.com/id/1480533125/photo/asian-woman-has-thai-massage-of-neck-stretching-for-treat-painful-from-office-syndrome.jpg?s=1024x1024&w=is&k=20&c=87cVi4sj-rk85wlseoYqrccpQJembKjM73nJnKwBe90=",
    faqs: [
      { q: "What should I prepare?", a: "Just a quiet room and a place for the therapist to set up her oils." }
    ]
  }
};

const ServiceDetailScreen = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, "Service", id); 
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) { setService(docSnap.data()); }
      } catch (e) { console.error("Firebase Error:", e); }
      finally { setLoading(false); }
    };
    fetchData();
  }, [id]);

  if (loading) return <div style={styles.loader}>Loading...</div>;

  // SMART MATCH LOGIC: Spelling match fix
  const getMatchedContent = () => {
    if (!service || !service.name) return serviceContent["Mackup"];
    
    const backendName = service.name.toLowerCase().trim();
    
    // Check if name is "Nails", "Facial", "Mackup" etc.
    const key = Object.keys(serviceContent).find(k => 
      backendName.includes(k.toLowerCase()) || k.toLowerCase().includes(backendName)
    );
    
    return key ? serviceContent[key] : serviceContent["Mackup"];
  };

  const content = getMatchedContent();

  return (
    <div style={styles.container}>
      <div style={styles.headerArea}>
        <h1 style={styles.mainTitle}>{content.title}</h1>
        <h2 style={styles.subTitle}>{content.subtitle}</h2>
      </div>
      
      <p style={styles.description}>{content.theory}</p>
      <p style={styles.description}>{content.theory2}</p>

      {/* FIXED IMAGE BOX */}
      <div style={styles.imageBox}>
        <img src={content.image} alt={service?.name} style={styles.image} />
      </div>

      <div style={styles.tableArea}>
        <h3 style={styles.tableHeading}>Service Rates</h3>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>Service Type</th>
              <th style={styles.th}>Price (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            {(service?.subservice || service?.subService)?.map((item, i) => {
               const serviceName = Object.keys(item).find(k => k.toLowerCase() !== 'price');
               return (
                <tr key={i} style={styles.tableRow}>
                  <td style={styles.td}>{serviceName}</td>
                  <td style={styles.td}>Rs. {item.price || item.Price}</td>
                </tr>
               );
            })}
          </tbody>
        </table>
      </div>

      <button 
        style={{
          ...styles.bookBtn, 
          backgroundColor: isClicked ? '#f97316' : '#333',
          transform: isClicked ? 'scale(0.98)' : 'scale(1)'
        }} 
        onMouseDown={() => setIsClicked(true)}
        onMouseUp={() => setIsClicked(false)}
        onMouseLeave={() => setIsClicked(false)}
        onClick={() => navigate(`/booking/${id}`)}
      >
        Book Appointment Now
      </button>

      <div style={styles.faqSection}>
        <h2 style={styles.faqMainTitle}>FAQs</h2>
        <div style={styles.faqGrid}>
          {content.faqs?.map((f, i) => (
            <div key={i} style={styles.faqItem}>
              <p style={styles.question}>{f.q}</p>
              <p style={styles.answer}>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '950px', margin: '0 auto', padding: '10px 20px 80px 20px', backgroundColor: '#fff' },
  loader: { textAlign: 'center', padding: '100px', fontSize: '20px', color: '#f97316' },
  headerArea: { marginTop: '0px', marginBottom: '35px', textAlign: 'center' },
  mainTitle: { fontSize: '46px', color: '#f97316', marginBottom: '5px', fontWeight: '700' },
  subTitle: { fontSize: '24px', color: '#333', fontWeight: '800', marginBottom: '35px' },
  description: { fontSize: '18px', color: '#555', lineHeight: '1.8', marginBottom: '20px' },
  imageBox: { 
    width: '100%', 
    borderRadius: '12px', 
    overflow: 'hidden', 
    margin: '30px 0', 
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'center'
  },
  image: { width: '100%', height: 'auto', display: 'block', maxHeight: '550px', objectFit: 'cover' },
  tableArea: { marginTop: '50px' },
  tableHeading: { fontSize: '28px', marginBottom: '20px' },
  table: { width: '100%', borderCollapse: 'collapse', marginBottom: '40px' },
  tableHead: { borderBottom: '2px solid #333' },
  th: { padding: '15px', textAlign: 'left', fontSize: '19px', fontWeight: 'bold' },
  td: { padding: '15px', borderBottom: '1px solid #eee', fontSize: '17px' },
  bookBtn: { 
    width: '100%', padding: '20px', color: '#fff', border: 'none', borderRadius: '5px', 
    fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px', transition: 'all 0.2s ease'
  },
  faqSection: { marginTop: '80px', borderTop: '1px solid #eee', paddingTop: '50px' },
  faqMainTitle: { fontSize: '38px', textAlign: 'center', marginBottom: '50px' },
  faqGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' },
  question: { fontSize: '18px', fontWeight: '700', color: '#333', marginBottom: '10px' },
  answer: { fontSize: '16px', color: '#666', lineHeight: '1.6' }
};

export default ServiceDetailScreen;