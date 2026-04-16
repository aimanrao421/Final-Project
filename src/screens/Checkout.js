import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const subtotal = location.state?.subtotal || 0;
  const shipping = location.state?.shipping || 400;
  const total = subtotal + shipping;
  const cartItems = location.state?.cartItems || [];

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponText, setCouponText] = useState("");

  // ✅ Form fields ke liye state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    city: "",
    address: "",
    phone: "",
    email: "",
    notes: ""
  });

  const handleInputChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  // ✅ Order Place karne ka function
  const handlePlaceOrder = async () => {
    // 1. Validation: Check if fields are empty
    if (!formData.firstName || !formData.lastName || !formData.address || !formData.city || !formData.phone || !formData.email) {
      alert("Please fill all the required (*) fields before placing the order.");
      return;
    }

    try {
      // 2. Prepare Order Object
      const orderData = {
        customer: formData,
        items: cartItems,
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        paymentMethod: paymentMethod,
        status: "Pending", // Admin panel ke liye status
        createdAt: serverTimestamp()
      };

      // 3. Save to Firebase Firestore
      await addDoc(collection(db, "orders"), orderData);

      alert("Order Placed Successfully! We will contact you soon.");
      
      // Order ke baad basket khali karna aur home par bhejna
      localStorage.removeItem("pari_basket");
      navigate("/");
      
    } catch (error) {
      console.error("Error placing order: ", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Checkout</h1>

      {/* Coupon Notification Bar */}
      <div style={styles.couponBar}>
        <span style={{ color: '#3b82f6' }}>📘</span> Have a coupon?{" "}
        <span style={styles.linkText} onClick={() => setShowCoupon(!showCoupon)}>
          Click here to enter your code
        </span>
      </div>

      {showCoupon && (
        <div style={styles.couponToggleBox}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              placeholder="Coupon code" 
              style={styles.couponInput} 
              onChange={(e) => setCouponText(e.target.value)}
            />
            <button style={styles.applyBtn}>Apply coupon</button>
          </div>
        </div>
      )}

      <div style={styles.flexLayout}>
        <div style={styles.billingSection}>
          <h2 style={styles.sectionTitle}>Billing details</h2>
          
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>First name *</label>
              <input type="text" style={styles.input} value={formData.firstName} onChange={(e) => handleInputChange(e, 'firstName')} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Last name *</label>
              <input type="text" style={styles.input} value={formData.lastName} onChange={(e) => handleInputChange(e, 'lastName')} />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Street address *</label>
            <input type="text" placeholder="House number and street name" style={styles.input} value={formData.address} onChange={(e) => handleInputChange(e, 'address')} />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Town / City *</label>
            <input type="text" style={styles.input} value={formData.city} onChange={(e) => handleInputChange(e, 'city')} />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone *</label>
            <input type="text" style={styles.input} value={formData.phone} onChange={(e) => handleInputChange(e, 'phone')} />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email address *</label>
            <input type="email" style={styles.input} value={formData.email} onChange={(e) => handleInputChange(e, 'email')} />
          </div>
        </div>

        <div style={styles.additionalSection}>
          <label style={styles.label}>Order notes (optional)</label>
          <textarea 
            placeholder="Special notes for delivery." 
            style={styles.textarea}
            value={formData.notes}
            onChange={(e) => handleInputChange(e, 'notes')}
          ></textarea>
        </div>
      </div>

      <h2 style={{...styles.sectionTitle, marginTop: '40px'}}>Your order</h2>
      <table style={styles.orderTable}>
        <tbody>
          {cartItems.map((item, index) => (
            <tr key={index} style={{borderBottom: '1px solid #eee'}}>
              <td style={styles.tableTd}>{item.name} × {item.quantity}</td>
              <td style={styles.tableTd}>Rs {item.price * item.quantity}.00</td>
            </tr>
          ))}
          <tr>
            <td style={{...styles.tableTd, fontWeight: 'bold'}}>Total</td>
            <td style={{...styles.tableTd, fontWeight: 'bold', fontSize: '18px'}}>Rs {total}.00</td>
          </tr>
        </tbody>
      </table>

      <div style={styles.paymentBox}>
        <div style={styles.paymentOption}>
          <input type="radio" name="pay" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
          <label style={{marginLeft: '10px'}}>Cash on delivery</label>
        </div>
        
        <div style={styles.paymentOption}>
          <input type="radio" name="pay" checked={paymentMethod === 'bank'} onChange={() => setPaymentMethod('bank')} />
          <label style={{marginLeft: '10px'}}>Direct bank transfer</label>
        </div>

        <div style={{textAlign: 'right', marginTop: '20px'}}>
          <button style={styles.placeOrderBtn} onClick={handlePlaceOrder}>
            Place order
          </button>
        </div>
      </div>
    </div>
  );
};

// Styles remain the same as you provided...
const styles = {
  container: { maxWidth: '1100px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' },
  mainTitle: { textAlign: 'center', color: '#f97316', fontSize: '32px', marginBottom: '30px' },
  couponBar: { padding: '15px', borderTop: '3px solid #3b82f6', backgroundColor: '#f9f9f9', marginBottom: '10px', fontSize: '15px' },
  linkText: { color: '#333', textDecoration: 'underline', cursor: 'pointer' },
  couponToggleBox: { border: '1px solid #eee', padding: '20px', marginBottom: '20px', borderRadius: '4px' },
  couponInput: { padding: '10px', border: '1px solid #ddd', width: '250px', borderRadius: '4px' },
  applyBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '10px 25px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' },
  flexLayout: { display: 'flex', gap: '50px' },
  billingSection: { flex: 1.5 },
  additionalSection: { flex: 1 },
  sectionTitle: { fontSize: '22px', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '20px' },
  row: { display: 'flex', gap: '20px' },
  inputGroup: { marginBottom: '20px', width: '100%' },
  label: { display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' },
  input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
  textarea: { width: '100%', height: '100px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
  orderTable: { width: '100%', borderCollapse: 'collapse', marginTop: '20px', border: '1px solid #eee' },
  tableTh: { textAlign: 'left', padding: '15px', backgroundColor: '#fafafa' },
  tableTd: { padding: '15px' },
  paymentBox: { backgroundColor: '#f4f4f4', padding: '30px', marginTop: '30px', borderRadius: '4px' },
  paymentOption: { marginBottom: '10px', fontWeight: 'bold' },
  bankNote: { backgroundColor: '#ddd', padding: '15px', fontSize: '14px', color: '#555', marginTop: '10px' },
  placeOrderBtn: { backgroundColor: '#f97316', color: '#fff', padding: '12px 30px', border: 'none', borderRadius: '4px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }
};

export default Checkout;