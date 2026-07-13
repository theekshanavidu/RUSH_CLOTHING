import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { PRODUCTS } from '../data/products';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reference to products collection in Firestore
    const productsRef = collection(db, 'products');
    const q = query(productsRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        items.push({ ...data, docId: doc.id, id: data.id || doc.id });
      });

      if (items.length > 0) {
        setProducts(items);
      } else {
        // Fallback to static PRODUCTS data if Firestore is empty
        // We parse standard static products to match database-like formatting
        setProducts(PRODUCTS);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore read error, falling back to local products:", error);
      setProducts(PRODUCTS);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { products, loading };
}
