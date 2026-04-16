import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { auth, db, storage } from "../firebase/firebase"; 
import { signOut, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { collection, query, where, onSnapshot, doc, setDoc, getDoc, serverTimestamp, orderBy, deleteDoc } from "firebase/firestore"; 
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"; 
import { useNavigate } from "react-router-dom";
import { FaBell, FaHistory, FaUser, FaCog, FaMoon, FaSun, FaChevronDown, FaToggleOn, FaToggleOff, FaSave, FaMapMarkerAlt, FaStar, FaHeart, FaCamera, FaTag, FaTimesCircle } from "react-icons/fa";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [activeSidebarTab, setActiveSidebarTab] = useState("Profile");
  const [activeProfileSubTab, setActiveProfileSubTab] = useState("Personal Profile");
  
  const [isSubmitting, setIsSubmitting] = useState(false); 
  const [userRating, setUserRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [userLocation, setUserLocation] = useState("Not set");
  const [notifications, setNotifications] = useState([]);

  // Profile Form States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [cnic, setCnic] = useState("");
  const [gender, setGender] = useState("Female");
  const [ageLimit, setAgeLimit] = useState("18-25");
  const [skinType, setSkinType] = useState("");
  const [hairType, setHairType] = useState("");
  const [hairLength, setHairLength] = useState("");
  const [hairTexture, setHairTexture] = useState("");
  const [city, setCity] = useState("");
  const [homeAddress, setHomeAddress] = useState("");
  const [profilePic, setProfilePic] = useState(null);

  // New Password States
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");

  useEffect(() => {
    if (!user) return;

    const loadUserData = async () => {
      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const d = userDoc.data();
          setFirstName(d.firstName || ""); 
          setLastName(d.lastName || "");
          setCnic(d.cnic || ""); 
          setGender(d.gender || "Female");
          setAgeLimit(d.ageLimit || "18-25"); 
          setSkinType(d.skinType || "");
          setHairType(d.hairType || ""); 
          setHairLength(d.hairLength || "");
          setHairTexture(d.hairTexture || ""); 
          setCity(d.city || "");
          setHomeAddress(d.homeAddress || "");
          setNotifEnabled(d.notificationsEnabled || false);
          setUserRating(d.userRating || 0);
          if (d.photoURL) setProfilePic(d.photoURL);
        }
      } catch (err) {
        console.log("Error loading profile:", err.message);
      }
    };
    loadUserData();

    const qB = query(collection(db, "Bookings"), where("userId", "==", user.uid));
    const unsubB = onSnapshot(qB, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qN = query(collection(db, "Notifications"), orderBy("createdAt", "desc"));
    const unsubN = onSnapshot(qN, (snapshot) => {
      setNotifications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => { unsubB(); unsubN(); };
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if(window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await deleteDoc(doc(db, "Bookings", bookingId));
        alert("Booking cancelled successfully!");
      } catch (e) { alert(e.message); }
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setProfilePic(previewUrl);
    try {
      setLoading(true);
      const storageRef = ref(storage, `profile_pics/${user.uid}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      await setDoc(doc(db, "users", user.uid), { photoURL: downloadURL }, { merge: true });
      setProfilePic(downloadURL);
      alert("✅ Profile picture updated!");
    } catch (err) { alert("Error: " + err.message); }
    finally { setLoading(false); }
  };

  const handleUpdatePassword = async () => {
    if (!oldPassword || !newPassword || !verifyPassword) return alert("All password fields are required!");
    if (newPassword !== verifyPassword) return alert("New passwords do not match!");
    
    setLoading(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, oldPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      alert("✅ Password Updated Successfully!");
      setOldPassword(""); setNewPassword(""); setVerifyPassword("");
    } catch (e) { alert("Error: " + e.message); }
    finally { setLoading(false); }
  };

  const handleSaveProfile = async () => {
    if (activeProfileSubTab === "Password") {
      handleUpdatePassword();
      return;
    }

    setLoading(true);
    try {
      await setDoc(doc(db, "users", user.uid), {
        firstName, lastName, cnic, gender, ageLimit,
        skinType, hairType, hairLength, hairTexture,
        city, homeAddress, notificationsEnabled: notifEnabled,
        updatedAt: serverTimestamp()
      }, { merge: true });
      alert("✅ Profile Saved!");
    } catch (e) { alert(e.message); }
    finally { setLoading(false); }
  };

  const handleToggleNotif = async () => {
    const newState = !notifEnabled;
    setNotifEnabled(newState);
    try {
      await setDoc(doc(db, "users", user.uid), { notificationsEnabled: newState }, { merge: true });
    } catch (e) { console.log(e.message); }
  };

  const handleRatingSubmit = async () => {
    if (userRating === 0) return alert("Pehle stars select karein!");
    setIsSubmitting(true);
    try {
      await setDoc(doc(db, "Ratings", user.uid), { 
        userId: user.uid,
        userName: `${firstName} ${lastName}`,
        rating: userRating,
        submittedAt: serverTimestamp() 
      }, { merge: true });
      await setDoc(doc(db, "users", user.uid), { userRating }, { merge: true });
      alert("Thanks for Rating!");
    } catch (e) { alert(e.message); }
    finally { setIsSubmitting(false); }
  };

  const handleLogout = async () => { await signOut(auth); navigate("/login"); };

  return (
    <div style={{...styles.wrapper, backgroundColor: darkMode ? '#121212' : '#f8f9fa', color: darkMode ? '#fff' : '#333'}}>
      
      {/* SIDEBAR */}
      <div style={{...styles.drawer, backgroundColor: darkMode ? '#1e1e1e' : '#fff'}}>
        <div style={styles.profileSection}>
          <div style={styles.avatarWrapper}>
            {profilePic ? <img src={profilePic} alt="User" style={styles.avatar} /> : 
            <div style={styles.bluePlaceholder}>{firstName ? firstName[0].toUpperCase() : 'A'}</div>}
            
            <label htmlFor="upload-photo" style={styles.cameraIcon}>
              <FaCamera />
            </label>
            <input type="file" id="upload-photo" style={{display:'none'}} onChange={handleImageUpload} accept="image/*" />
          </div>
          <h3 style={styles.userName}>{firstName} {lastName || "User"}</h3>
          <p style={styles.userIdText}>ID: {user?.uid}</p>
        </div>
        <ul style={styles.menuList}>
          {[{ name: "Profile", icon: <FaUser /> }, { name: "Booking History", icon: <FaHistory /> }, { name: "Notifications", icon: <FaBell /> }, { name: "Rate Us", icon: <FaStar /> }, { name: "Settings", icon: <FaCog /> }].map((opt) => (
            <li key={opt.name} style={styles.menuItem(activeSidebarTab === opt.name)} onClick={() => setActiveSidebarTab(opt.name)}>
              {opt.icon} <span style={{marginLeft:'12px'}}>{opt.name}</span>
            </li>
          ))}
        </ul>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.content}>
        <div style={{...styles.card, backgroundColor: darkMode ? '#1e1e1e' : '#fff'}}>
          
          {activeSidebarTab === "Profile" && (
            <div>
              <div style={styles.subTabWrapper}>
                {["Personal Profile", "Beauty Profile", "Address", "Password"].map(t => (
                  <div key={t} style={styles.subTab(activeProfileSubTab === t)} onClick={() => setActiveProfileSubTab(t)}>{t}</div>
                ))}
              </div>
              {activeProfileSubTab === "Personal Profile" && (
                <div style={styles.formGrid}>
                  <div style={styles.row}>
                    <div style={styles.flexColumn}><label style={styles.label}>First Name</label><input style={styles.inputField} value={firstName} onChange={(e)=>setFirstName(e.target.value)} /></div>
                    <div style={styles.flexColumn}><label style={styles.label}>Last Name</label><input style={styles.inputField} value={lastName} onChange={(e)=>setLastName(e.target.value)} /></div>
                  </div>
                  <div style={styles.inputGroup}><label style={styles.label}>CNIC</label><input style={styles.inputField} value={cnic} onChange={(e)=>setCnic(e.target.value)} /></div>
                  <div style={styles.inputGroup}><label style={styles.label}>Gender</label><select style={styles.inputField} value={gender} onChange={(e)=>setGender(e.target.value)}><option>Female</option><option>Male</option></select></div>
                  <div style={styles.inputGroup}><label style={styles.label}>Age Limit</label><select style={styles.inputField} value={ageLimit} onChange={(e)=>setAgeLimit(e.target.value)}><option>18-25</option><option>26-35</option><option>36+</option></select></div>
                </div>
              )}
              {activeProfileSubTab === "Beauty Profile" && (
                <div style={styles.formGrid}>
                  <BeautySelect label="Skin Type" options={["Dry", "Oily", "Combination"]} value={skinType} onChange={setSkinType} />
                  <BeautySelect label="Hair Type" options={["Fine", "Dry", "Oily"]} value={hairType} onChange={setHairType} />
                  <BeautySelect label="Hair Length" options={["Short", "Shoulder", "Long"]} value={hairLength} onChange={setHairLength} />
                  <BeautySelect label="Hair Texture" options={["Silk", "Wavy", "Curly"]} value={hairTexture} onChange={setHairTexture} />
                </div>
              )}
              {activeProfileSubTab === "Address" && (
                <div style={styles.formGrid}>
                  <div style={styles.inputGroup}><label style={styles.label}>City</label><input style={styles.inputField} value={city} onChange={(e)=>setCity(e.target.value)} /></div>
                  <div style={styles.inputGroup}><label style={styles.label}>Home Address</label><input style={styles.inputField} value={homeAddress} onChange={(e)=>setHomeAddress(e.target.value)} /></div>
                </div>
              )}
              {/* PASSWORD TAB CONTENT */}
              {activeProfileSubTab === "Password" && (
                <div style={styles.formGrid}>
                  <div style={styles.inputGroup}><label style={styles.label}>Current Password</label><input type="password" style={styles.inputField} value={oldPassword} onChange={(e)=>setOldPassword(e.target.value)} placeholder="Enter current password" /></div>
                  <div style={styles.inputGroup}><label style={styles.label}>New Password</label><input type="password" style={styles.inputField} value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} placeholder="Enter new password" /></div>
                  <div style={styles.inputGroup}><label style={styles.label}>Confirm New Password</label><input type="password" style={styles.inputField} value={verifyPassword} onChange={(e)=>setVerifyPassword(e.target.value)} placeholder="Confirm new password" /></div>
                </div>
              )}
              <button onClick={handleSaveProfile} style={styles.saveBtn} disabled={loading}>
                {loading ? "Processing..." : <><FaSave style={{marginRight:'8px'}}/> {activeProfileSubTab === "Password" ? "Update Password" : "Save All Info"}</>}
              </button>
            </div>
          )}
{activeSidebarTab === "Notifications" && (
  <div>
    <div style={styles.settingRow}>
      <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
        <FaBell color="#f97316" size={20} />
        <span style={{fontSize:'18px', fontWeight:'bold'}}>Notification Center</span>
      </div>
      <div onClick={handleToggleNotif} style={{cursor:'pointer', fontSize:'32px', color: notifEnabled ? '#f97316' : '#ccc'}}>
        {notifEnabled ? <FaToggleOn /> : <FaToggleOff />}
      </div>
    </div>
    
    <hr style={{margin:'20px 0', border:'0.1px solid #eee'}}/>
    
    {!notifEnabled ? (
      <p style={{textAlign:'center', color:'#999', padding:'20px'}}>Enable notifications to stay updated with your bookings and offers.</p>
    ) : (
      <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
        {notifications.length > 0 ? notifications.map(n => (
          <div key={n.id} style={{
            ...styles.notifCard, 
            borderLeft: n.type === 'status_update' ? '5px solid #22c55e' : '5px solid #f97316',
            backgroundColor: n.isRead ? '#fff' : '#fffaf5' // Unread notifications thori highlight hongi
          }}>
             {/* Icon logic: Agar booking update hai to Bell, agar offer hai to Tag */}
             <div style={{
               ...styles.notifIcon, 
               backgroundColor: n.type === 'status_update' ? '#22c55e' : '#f97316'
             }}>
               {n.type === 'status_update' ? <FaHistory size={14}/> : <FaTag size={14}/>}
             </div>

             <div style={{flex:1}}>
               <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                 <h4 style={{margin:0, fontSize:'14px', color:'#333', fontWeight:'bold'}}>{n.title}</h4>
                 <small style={{fontSize:'10px', color:'#aaa'}}>
                   {n.createdAt?.toDate ? n.createdAt.toDate().toLocaleDateString() : 'Recently'}
                 </small>
               </div>
               
               <p style={{margin:'6px 0', fontSize:'13px', color:'#555', lineHeight:'1.4'}}>{n.message}</p>
               
               {/* Agar notification mein price update hai */}
               {n.newPrice && (
                 <span style={{backgroundColor:'#f97316', color:'#fff', padding:'2px 8px', borderRadius:'4px', fontSize:'11px'}}>
                   New Price: Rs. {n.newPrice}
                 </span>
               )}
             </div>
          </div>
        )) : (
          <div style={{textAlign:'center', padding:'40px'}}>
             <FaBell size={30} color="#ddd" style={{marginBottom:'10px'}}/>
             <p style={{color:'#999'}}>No new notifications yet.</p>
          </div>
        )}
      </div>
    )}
  </div>
)}

          {activeSidebarTab === "Booking History" && (
            <div>
              <h3 style={{color: '#f97316', marginBottom: '20px'}}>Booking History</h3>
              {bookings.length > 0 ? bookings.map(item => (
                <div key={item.id} style={styles.historyCard}>
                  <div style={{flex: 1}}>
                    <h4 style={{margin:0, color:'#f97316'}}>{item.serviceName} {item.subType && <span style={{fontSize:'12px', color:'#999'}}>({item.subType})</span>}</h4>
                    {item.status === 'Approved' ? (
                      <p style={{fontSize:'12px', color:'#777', margin:'5px 0'}}>
                         📅 Date: <b>{item.bookingDate || "N/A"}</b> | ⏰ Time: <b>{item.bookingTime || "N/A"}</b>
                      </p>
                    ) : (
                      <p style={{fontSize:'12px', color:'#aaa', margin:'5px 0'}}>Schedule will appear once approved.</p>
                    )}
                    <span style={styles.statusBadge(item.status)}>{item.status || "Pending"}</span>
                  </div>
                  <div style={{textAlign:'right', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
                    <strong>Rs. {item.totalPrice}</strong>
                    {item.status !== 'Approved' && (
                      <button onClick={() => handleCancelBooking(item.id)} style={styles.cancelLink}>
                        <FaTimesCircle style={{marginRight:'4px'}}/> Cancel
                      </button>
                    )}
                  </div>
                </div>
              )) : <p style={{textAlign:'center', color:'#999'}}>No bookings found.</p>}
            </div>
          )}

          {activeSidebarTab === "Rate Us" && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <FaHeart size={50} color="#f97316" style={{ marginBottom: '20px' }} />
              <h3>Rate our service</h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '25px 0' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} size={45} style={{cursor:'pointer', color: userRating >= star ? '#f97316' : '#ddd'}} onClick={() => setUserRating(star)} />
                ))}
              </div>
              <button onClick={handleRatingSubmit} disabled={isSubmitting} style={styles.saveBtn}>{isSubmitting ? "Submitting..." : "Submit Rating"}</button>
            </div>
          )}

          {activeSidebarTab === "Settings" && (
            <div style={styles.formGrid}>
              <div style={styles.settingRow}><span>Dark Mode</span><button onClick={() => setDarkMode(!darkMode)} style={styles.modeBtn}>{darkMode ? <FaSun color="yellow"/> : <FaMoon />}</button></div>
              <div style={styles.settingRow}><span>GPS Sync</span><button style={styles.locBtn} onClick={()=>setUserLocation("Synced")}><FaMapMarkerAlt /> {userLocation === "Synced" ? "On" : "Sync"}</button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BeautySelect = ({ label, options, value, onChange }) => (
  <div style={styles.inputGroup}>
    <label style={styles.label}>{label}</label>
    <div style={styles.selectWrapper}>
      <select style={styles.selectInput(value !== "")} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select {label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <FaChevronDown style={styles.selectIcon}/>
    </div>
  </div>
);

const styles = {
  wrapper: { display: "flex", minHeight: "100vh" },
  drawer: { width: "260px", padding: "30px", borderRight: "1px solid #eee" },
  content: { flexGrow: 1, padding: "40px", display: 'flex', justifyContent: 'center' },
  card: { padding: "40px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(0,0,0,0.04)", width: '100%', maxWidth: '700px' },
  profileSection: { textAlign: "center", marginBottom: "30px" },
  avatarWrapper: { width: "100px", height: "100px", margin: "0 auto 10px", position: 'relative' },
  avatar: { width: "100%", height: "100%", borderRadius: "50%", border: "2px solid #f97316", objectFit: 'cover' },
  bluePlaceholder: { width: "100%", height: "100%", borderRadius: "50%", backgroundColor: "#3498db", color: "#fff", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "36px", fontWeight: "bold", border: "2px solid #f97316" },
  cameraIcon: { position: 'absolute', bottom: '0', right: '0', backgroundColor: '#f97316', color: '#fff', borderRadius: '50%', padding: '7px', cursor: 'pointer', display: 'flex', border: '2px solid #fff' },
  userName: { fontSize: "18px", fontWeight: "bold", margin: "5px 0" },
  userIdText: { fontSize: "10px", color: "#f97316", backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '4px', display:'inline-block' },
  menuList: { listStyle: 'none', padding: 0 },
  menuItem: (active) => ({ padding: "12px", borderRadius: "10px", cursor: "pointer", display: "flex", alignItems: "center", backgroundColor: active ? "#fff7ed" : "transparent", color: active ? "#f97316" : "#64748b", marginBottom: '5px' }),
  logoutBtn: { width: '100%', padding: '12px', borderRadius: '10px', border: 'none', backgroundColor: '#fff1f2', color: '#e11d48', fontWeight: 'bold', cursor:'pointer' },
  subTabWrapper: { display: 'flex', borderBottom: '1px solid #eee', marginBottom: '30px' },
  subTab: (active) => ({ padding: '12px 18px', cursor: 'pointer', color: active ? '#f97316' : '#666', borderBottom: active ? '3px solid #f97316' : 'none', fontWeight: 'bold' }),
  formGrid: { display: 'flex', flexDirection: 'column', gap: '15px' },
  row: { display: 'flex', gap: '15px' },
  flexColumn: { flex: 1, display: 'flex', flexDirection: 'column' },
  label: { fontSize: '11px', color: '#999', marginBottom: '5px', fontWeight:'bold' },
  inputField: { width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#f3f4f6', border: 'none', outline: 'none' },
  saveBtn: { backgroundColor: '#f97316', color: '#fff', padding: '15px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight:'bold', width:'100%', display:'flex', justifyContent:'center', alignItems:'center' },
  historyCard: { display: 'flex', justifyContent: 'space-between', padding: '15px', border: '1px solid #eee', borderRadius: '12px', marginBottom: '10px' },
  statusBadge: (status) => ({ fontSize: '10px', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold', display: 'inline-block', backgroundColor: status === 'Approved' ? '#dcfce7' : '#fef9c3', color: status === 'Approved' ? '#166534' : '#854d0e' }),
  settingRow: { display: 'flex', justifyContent: 'space-between', alignItems:'center', padding: '10px 0' },
  modeBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' },
  locBtn: { background: '#f97316', color: '#fff', border: 'none', padding: '6px 15px', borderRadius: '20px', cursor: 'pointer' },
  selectWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
  selectInput: (isSelected) => ({ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#f3f4f6', border: isSelected ? '1px solid #f97316' : 'none', appearance: 'none', outline: 'none' }),
  selectIcon: { position: 'absolute', right: '12px', pointerEvents: 'none', color: '#aaa' },
  notifCard: { display:'flex', gap:'15px', padding:'15px', borderRadius:'15px', backgroundColor:'#fffaf5', border:'1px solid #ffe7d1' },
  notifIcon: { width:'40px', height:'40px', borderRadius:'10px', backgroundColor:'#f97316', color:'#fff', display:'flex', justifyContent:'center', alignItems:'center' },
  cancelLink: { border:'none', background:'none', color:'#e11d48', fontSize:'12px', cursor:'pointer', display:'flex', alignItems:'center', marginTop:'10px', fontWeight:'bold' }
};

export default Profile;