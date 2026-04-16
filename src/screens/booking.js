import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase/firebase';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Booking = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [serviceData, setServiceData] = useState(location.state?.serviceData || null);
    const [selectedSub, setSelectedSub] = useState(null);
    const [loading, setLoading] = useState(!serviceData);
    
    const [locationType, setLocationType] = useState('salon');
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isPending, setIsPending] = useState(false);

    // --- NEW STATES FOR DATE AND TIME ---
    const [bookingDate, setBookingDate] = useState("");
    const [bookingTime, setBookingTime] = useState("");

    const allowedCities = ["lodhran", "bahawalpur", "dunia pur", "kehror pacca", "karapaka basti"];

    useEffect(() => {
        const fetchBackupData = async () => {
            if (!serviceData) {
                try {
                    const docRef = doc(db, "Service", id);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setServiceData(data);
                        const list = data.subservice || data.subService || [];
                        if (list.length > 0) setSelectedSub(list[0]);
                    }
                } catch (e) { 
                    console.error("Error fetching data:", e); 
                } finally { 
                    setLoading(false); 
                }
            }
        };
        fetchBackupData();
    }, [id, serviceData]);

    const parseSubService = (item) => {
        if (!item) return { name: "Select...", price: 0 };
        const price = item.Price || item.price || 0;
        const name = Object.keys(item).find(k => k !== 'Price' && k !== 'price') || "Service";
        return { name, price };
    };

    const currentSub = parseSubService(selectedSub);
    const isHomeAvailable = allowedCities.includes(city.toLowerCase().trim());
    const homeCharges = (locationType === 'home' && isHomeAvailable) ? 500 : 0;
    const total = parseInt(currentSub.price) + homeCharges;

    const handleConfirm = async () => {
        // Validation Checks
        if (!phoneNumber || phoneNumber.length < 10) return alert("📞 Please enter a valid phone number!");
        
        // --- NEW VALIDATION FOR DATE & TIME ---
        if (!bookingDate) return alert("📅 Please select a booking date.");
        if (!bookingTime) return alert("⏰ Please select a booking time.");

        if (locationType === 'home') {
            if (!city) return alert("🏙️ Please enter your city name.");
            if (!isHomeAvailable) return alert("❌ Home service is only available in allowed areas.");
            if (!address) return alert("📍 Please provide your house address.");
        }

        try {
            const bookingPayload = {
                userId: auth.currentUser?.uid || "Guest",
                serviceName: serviceData?.name || "Service",
                subService: currentSub.name,
                totalPrice: total,
                location: locationType,
                address: locationType === 'home' ? address : 'At Salon',
                city: city || 'N/A',
                phone: phoneNumber,
                // --- SAVING DATE & TIME TO BACKEND ---
                bookingDate: bookingDate,
                bookingTime: bookingTime,
                status: 'Pending',
                createdAt: serverTimestamp()
            };

            await addDoc(collection(db, "Bookings"), bookingPayload);
            setIsPending(true);
            alert("✅ Booking Success! Pari Salon will contact you soon.");
        } catch (e) { 
            console.error("Booking Error:", e);
            alert("⚠️ Connection Error! Please try again."); 
        }
    };

    if (loading) return <div style={styles.loader}>Loading Pari Salon...</div>;

    if (isPending) return (
        <div style={styles.pendingScreen}>
            <div style={styles.successIcon}>⏳</div>
            <h2>Booking Request Pending</h2>
            <p>Your request for {bookingDate} at {bookingTime} has been sent.</p>
            <button onClick={() => navigate('/')} style={styles.homeBtn}>Back to Home</button>
        </div>
    );

    return (
        <div style={styles.wrapper}>
            <div style={styles.header}>
                <h1 style={{color: '#f97316', margin: 0}}>{serviceData?.name?.toUpperCase() || "BOOKING"}</h1>
            </div>

            <div style={styles.formContent}>
                <label style={styles.label}>Service Type</label>
                <select 
                    style={styles.input}
                    onChange={(e) => {
                        const list = serviceData.subservice || serviceData.subService || [];
                        setSelectedSub(list[e.target.selectedIndex]);
                    }}
                >
                    {(serviceData?.subservice || serviceData?.subService || []).map((s, i) => (
                        <option key={i} value={i}>{parseSubService(s).name}</option>
                    ))}
                </select>

                <div style={styles.selectionInfo}>
                    <span>Selected: <strong>{currentSub.name}</strong></span>
                    <span style={{color: '#f97316', fontWeight: 'bold'}}>Rs. {currentSub.price}</span>
                </div>

                {/* --- DATE & TIME SELECTION UI --- */}
                <div style={styles.row}>
                    <div style={{flex: 1}}>
                        <label style={styles.label}>Date</label>
                        <input 
                            type="date" 
                            style={styles.input} 
                            min={new Date().toISOString().split('T')[0]} // Past dates block
                            onChange={(e) => setBookingDate(e.target.value)}
                        />
                    </div>
                    <div style={{flex: 1}}>
                        <label style={styles.label}>Time</label>
                        <input 
                            type="time" 
                            style={styles.input} 
                            onChange={(e) => setBookingTime(e.target.value)}
                        />
                    </div>
                </div>

                <label style={styles.label}>Location Choice</label>
                <div style={styles.row}>
                    <button style={{...styles.tab, background: locationType==='salon'?'#f97316':'#111'}} onClick={()=>setLocationType('salon')}>At Salon</button>
                    <button style={{...styles.tab, background: locationType==='home'?'#f97316':'#111'}} onClick={()=>setLocationType('home')}>At Home</button>
                </div>

                {locationType === 'home' && (
                    <div style={{marginTop: 20}}>
                        <input style={styles.input} placeholder="Enter City (e.g. Lodhran)" onChange={(e)=>setCity(e.target.value)} />
                        {city && (
                            <div style={isHomeAvailable ? styles.successMsg : styles.errorMsg}>
                                {isHomeAvailable ? "✅ Service Available! (Rs. 500 Home Charges)" : "⚠️ Home service not available."}
                            </div>
                        )}
                        <textarea style={styles.input} value={address} placeholder="Address" onChange={(e)=>setAddress(e.target.value)} />
                    </div>
                )}

                <label style={styles.label}>Your Phone Number</label>
                <input style={styles.input} type="tel" placeholder="03XXXXXXXXX" onChange={(e)=>setPhoneNumber(e.target.value)} />

                <div style={styles.billBox}>
                    <div style={styles.billRow}><span>Service:</span> <span>Rs. {currentSub.price}</span></div>
                    {locationType === 'home' && isHomeAvailable && <div style={styles.billRow}><span>Home Visit:</span> <span>Rs. 500</span></div>}
                    <div style={styles.totalRow}><span>Total:</span> <span>Rs. {total}</span></div>
                </div>

                <button style={styles.confirmBtn} onClick={handleConfirm}>Confirm Appointment</button>
            </div>
        </div>
    );
};

// ... Styles remain the same ...
const styles = {
    wrapper: { maxWidth: '450px', margin: '30px auto', background: '#000', borderRadius: '15px', color: '#fff', overflow: 'hidden', border: '1px solid #333', fontFamily: 'Arial, sans-serif' },
    header: { background: '#111', padding: '30px 20px', textAlign: 'center', borderBottom: '2px solid #f97316' },
    formContent: { padding: '25px' },
    label: { display: 'block', fontSize: '11px', color: '#888', marginTop: '15px', fontWeight: 'bold', textTransform: 'uppercase' },
    input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: '#fff', marginTop: '8px', boxSizing: 'border-box', outline: 'none', colorScheme: 'dark' }, // colorScheme for better date picker visibility
    selectionInfo: { marginTop: '10px', display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#1a1a1a', borderRadius: '8px' },
    row: { display: 'flex', gap: '10px', marginTop: '5px' },
    tab: { flex: 1, padding: '12px', border: 'none', borderRadius: '8px', cursor: 'pointer', color: '#fff', fontWeight: 'bold' },
    successMsg: { color: '#00c851', fontSize: '12px', marginTop: '8px', background: 'rgba(0,200,81,0.1)', padding: '8px', borderRadius: '5px' },
    errorMsg: { color: '#ff4444', fontSize: '12px', marginTop: '8px', background: 'rgba(255,68,68,0.1)', padding: '8px', borderRadius: '5px' },
    billBox: { background: '#111', padding: '15px', borderRadius: '10px', marginTop: '20px', border: '1px solid #222' },
    billRow: { display: 'flex', justifyContent: 'space-between', color: '#aaa', marginBottom: '8px', fontSize: '14px' },
    totalRow: { display: 'flex', justifyContent: 'space-between', color: '#f97316', fontWeight: 'bold', fontSize: '20px', borderTop: '1px solid #333', paddingTop: '10px', marginTop: '10px' },
    confirmBtn: { width: '100%', padding: '16px', background: '#f97316', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', marginTop: '25px', cursor: 'pointer' },
    loader: { textAlign: 'center', padding: '100px', background: '#000', color: '#f97316', height: '100vh' },
    pendingScreen: { textAlign: 'center', padding: '100px 20px', background: '#000', color: '#fff', height: '100vh' },
    successIcon: { fontSize: '50px', marginBottom: '20px' },
    homeBtn: { padding: '12px 25px', background: '#f97316', color: '#fff', border: 'none', borderRadius: '8px', marginTop: '20px', cursor: 'pointer' }
};

export default Booking;