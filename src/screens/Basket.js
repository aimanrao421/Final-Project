import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimes, FaTruck, FaShoppingBasket } from "react-icons/fa";

const Basket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("pari_basket");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [lastAdded, setLastAdded] = useState(null);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("Pakistan");
  const shippingCost = 400;

  useEffect(() => {
    const newProduct = location.state?.product;
    if (newProduct) {
      setLastAdded(newProduct.name);
      setCartItems((prevItems) => {
        const exists = prevItems.find(item => item.id === newProduct.id);
        let updatedItems;
        if (exists) {
          updatedItems = prevItems.map(item => 
            item.id === newProduct.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          updatedItems = [...prevItems, { ...newProduct, quantity: 1 }];
        }
        localStorage.setItem("pari_basket", JSON.stringify(updatedItems));
        return updatedItems;
      });
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleQtyChange = (id, value) => {
    const val = parseInt(value);
    if (val > 0) {
      const updated = cartItems.map(item => item.id === id ? { ...item, quantity: val } : item);
      setCartItems(updated);
      setIsUpdated(true);
    }
  };

  const handleUpdateBasket = () => {
    localStorage.setItem("pari_basket", JSON.stringify(cartItems));
    setIsUpdated(false);
    alert("Basket Updated!");
  };

  const handleRemoveProduct = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("pari_basket", JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // --- YE WALI LINE ADD KI HAI NAVIGATION KE LIYE ---
  const handleProceedToCheckout = () => {
    navigate("/checkout", { 
      state: { 
        subtotal: subtotal, 
        shipping: shippingCost, 
        cartItems: cartItems 
      } 
    });
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <h1 style={styles.header}>Basket</h1>
        <div style={styles.emptyBasketBar}>
          <FaShoppingBasket style={{ marginRight: '10px' }} color="#3b82f6" />
          Your basket is currently empty.
        </div>
        <button onClick={() => navigate("/products")} style={styles.returnBtn}>Return to shop</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Basket</h1>
      
      <div style={styles.alertBar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaCheckCircle color="#8bc34a" />
          <span>“{lastAdded || "Item"}” has been added to your basket.</span>
        </div>
        <button onClick={() => navigate("/products")} style={styles.continueBtn}>Continue shopping</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}></th>
            <th style={styles.th}></th>
            <th style={styles.th}>Product</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Quantity</th>
            <th style={styles.th}>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}><FaTimes color="#e11d48" style={{ cursor: 'pointer' }} onClick={() => handleRemoveProduct(item.id)} /></td>
              <td style={styles.td}><img src={item.image} alt={item.name} style={styles.itemImg} /></td>
              <td style={styles.td}><span style={styles.productLink}>{item.name}</span></td>
              <td style={styles.td}>₨{item.price}.00</td>
              <td style={styles.td}>
                <input type="number" value={item.quantity} onChange={(e) => handleQtyChange(item.id, e.target.value)} style={styles.qtyInput} />
              </td>
              <td style={styles.td}>₨{item.price * item.quantity}.00</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={styles.actionRow}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input type="text" placeholder="Coupon code" style={styles.couponInput} />
          <button style={styles.applyBtn}>Apply coupon</button>
        </div>
        <button 
          onClick={handleUpdateBasket} 
          style={isUpdated ? styles.updateBtnActive : styles.updateBtnDisabled}
          disabled={!isUpdated}
        >
          Update basket
        </button>
      </div>

      <div style={styles.totalsContainer}>
        <h2 style={styles.totalsTitle}>Basket totals</h2>
        <div style={styles.totalRow}><span>Subtotal</span><span>₨{subtotal}.00</span></div>
        
        <div style={styles.shippingSection}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <span>Shipping</span>
            <span style={{ fontWeight: 'bold' }}>Flat rate: ₨{shippingCost}.00</span>
          </div>
          
          <div style={{ textAlign: 'right', marginTop: '10px' }}>
            <div onClick={() => setShowAddressForm(!showAddressForm)} style={styles.changeAddress}>
              Change address <FaTruck size={12} style={{marginLeft: '5px'}}/>
            </div>
            
            {showAddressForm && (
              <div style={styles.addressForm}>
                <select 
                  style={styles.fullWidthInput} 
                  value={selectedCountry} 
                  onChange={(e) => setSelectedCountry(e.target.value)}
                >
                  <option value="Pakistan">Pakistan</option>
                  <option value="Other">Other Region</option>
                </select>

                {selectedCountry === "Pakistan" ? (
                  <select style={styles.fullWidthInput}>
                    <option value="">Select Province</option>
                    <option>Punjab</option>
                    <option>Sindh</option>
                    <option>KPK</option>
                    <option>Balochistan</option>
                    <option>Azad Kashmir</option>
                    <option>Gilgit Baltistan</option>
                  </select>
                ) : (
                  <input type="text" placeholder="State / County" style={styles.fullWidthInput} />
                )}

                <input type="text" placeholder="City" style={styles.fullWidthInput} />
                <input type="text" placeholder="Postcode / ZIP" style={styles.fullWidthInput} />

                <button style={styles.updateTotalsBtn} onClick={() => setShowAddressForm(false)}>
                  Update totals
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={{ ...styles.totalRow, borderBottom: 'none', fontWeight: 'bold', fontSize: '18px' }}>
          <span>Total</span><span>₨{subtotal + shippingCost}.00</span>
        </div>
        
        {/* --- YAHA BUTTON KO HANDLE KIYA HAI --- */}
        <button onClick={handleProceedToCheckout} style={styles.checkoutBtn}>
          Proceed to checkout
        </button>
      </div>
    </div>
  );
};

// Styles same rahengi
const styles = {
  container: { maxWidth: '1100px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' },
  header: { textAlign: 'center', color: '#f97316', fontSize: '32px', marginBottom: '30px' },
  alertBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderTop: '3px solid #8bc34a', backgroundColor: '#fff', marginBottom: '30px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
  continueBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  table: { width: '100%', borderCollapse: 'collapse', marginBottom: '20px' },
  th: { padding: '15px', textAlign: 'left', borderBottom: '2px solid #eee' },
  td: { padding: '15px', borderBottom: '1px solid #eee' },
  itemImg: { width: '60px', height: '60px', borderRadius: '4px' },
  productLink: { color: '#f97316', fontWeight: 'bold' },
  qtyInput: { width: '50px', padding: '8px', textAlign: 'center', border: '1px solid #ddd' },
  actionRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '40px' },
  couponInput: { padding: '10px', border: '1px solid #ddd', width: '150px' },
  applyBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', fontWeight: 'bold' },
  updateBtnActive: { backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '10px 25px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' },
  updateBtnDisabled: { backgroundColor: '#fcd9bd', color: '#fff', border: 'none', padding: '10px 25px', cursor: 'not-allowed', fontWeight: 'bold', borderRadius: '4px' },
  totalsContainer: { width: '450px', marginLeft: 'auto', border: '1px solid #eee', padding: '25px', backgroundColor: '#fff' },
  totalsTitle: { fontSize: '24px', borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: 0 },
  totalRow: { display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #eee' },
  shippingSection: { padding: '15px 0', borderBottom: '1px solid #eee' },
  changeAddress: { color: '#f97316', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  addressForm: { marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' },
  fullWidthInput: { padding: '12px', border: '1px solid #ddd', width: '100%', boxSizing: 'border-box', borderRadius: '4px', fontSize: '14px' },
  updateTotalsBtn: { backgroundColor: '#333', color: '#fff', border: 'none', padding: '12px', cursor: 'pointer', width: '100%', fontWeight: 'bold', borderRadius: '4px' },
  checkoutBtn: { width: '100%', backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '15px', fontWeight: 'bold', fontSize: '18px', marginTop: '20px', cursor: 'pointer', borderRadius: '4px' },
  emptyBasketBar: { padding: '20px', borderTop: '3px solid #3b82f6', backgroundColor: '#f9f9f9', marginBottom: '30px' },
  returnBtn: { backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '12px 25px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' }
};

export default Basket;