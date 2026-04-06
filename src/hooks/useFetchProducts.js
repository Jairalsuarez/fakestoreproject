import { useEffect, useState } from "react";

import { getProducts, getProductsByCategory } from "../services/api";

async function loadProducts(category) {
  return category ? getProductsByCategory(category) : getProducts();
}

export function useFetchProducts(category) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      setProducts(await loadProducts(category));
    } catch {
      setError("No pudimos cargar los productos en este momento.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  return { products, loading, error, retry: fetchProducts };
}
