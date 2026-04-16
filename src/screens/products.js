import React, { useEffect, useState } from "react";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom"; // Navigation ke liye

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("default");
  const navigate = useNavigate(); // Hook initialize karein

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, "Products")); 
        const snap = await getDocs(q);
        const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(list);
      } catch (e) {
        console.error("Error fetching products:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Basket screen par bhejne ka function
  const handleAddToBasket = (product) => {
    // Hum pura product object Basket screen ko pass kar rahe hain
    navigate("/basket", { state: { product } });
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortType === "lowToHigh") return a.price - b.price;
    if (sortType === "highToLow") return b.price - a.price;
    return 0;
  });

  return (
    <div style={styles.container}>
      <div style={styles.bannerContainer}>
        <img 
          src="https://img.freepik.com/premium-photo/flat-lay-assortment-beauty-products_926199-2905006.jpg" 
          alt="Product Header" 
          style={styles.bannerImg} 
        />
      </div>

      <div style={styles.filterBar}>
        <p style={styles.resultsText}>Showing all {products.length} results</p>
        <select 
          style={styles.select} 
          onChange={(e) => setSortType(e.target.value)}
          value={sortType}
        >
          <option value="default">Default sorting</option>
          <option value="lowToHigh">Sort by price: low to high</option>
          <option value="highToLow">Sort by price: high to low</option>
        </select>
      </div>

      {loading ? (
        <div style={styles.loader}>Loading products...</div>
      ) : (
        <div style={styles.grid}>
          {sortedProducts.map((p) => (
            <div key={p.id} style={styles.productCard}>
              <div style={styles.imgWrapper}>
                <img src={p.image || "https://via.placeholder.com/300"} alt={p.name} style={styles.productImg} />
              </div>
              <h3 style={styles.productTitle}>{p.name}</h3>
              <p style={styles.price}>₨{p.price}.00</p>
              {/* Click handle karne ke liye function call */}
              <button 
                style={styles.addBtn} 
                onClick={() => handleAddToBasket(p)}
              >
                Add to basket
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Styles wahi rahen ge jo aapne diye hain...
const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', paddingBottom: '50px' },
  bannerContainer: { width: '100%', height: 'auto', marginBottom: '30px' },
  bannerImg: { width: '100%', display: 'block' },
  filterBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', marginBottom: '30px', flexWrap: 'wrap', gap: '10px' },
  resultsText: { fontSize: '15px', color: '#777' },
  select: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', outline: 'none', color: '#555', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '30px', padding: '0 20px' },
  productCard: { textAlign: 'center', transition: '0.3s' },
  imgWrapper: { overflow: 'hidden', borderRadius: '8px', marginBottom: '15px' },
  productImg: { width: '100%', height: '280px', objectFit: 'cover' },
  productTitle: { fontSize: '18px', fontWeight: '500', color: '#333', marginBottom: '8px' },
  price: { fontSize: '16px', fontWeight: 'bold', color: '#f97316', marginBottom: '12px' },
  addBtn: { backgroundColor: '#333', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: '600' },
  loader: { textAlign: 'center', padding: '100px', fontSize: '18px', color: '#f97316' }
};