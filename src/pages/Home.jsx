import axios from "axios";
import { useEffect, useState } from "react";
import { api } from "../assets/services/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${api}/products`);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900 mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-stone-700">
            Cargando productos...
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <h1 className="text-4xl font-black text-stone-900 mb-12">
        Nuestros Productos
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
          >
            <div className="h-48 flex items-center justify-center mb-4 bg-stone-50 rounded-xl">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-auto object-contain"
              />
            </div>
            <h3 className="text-sm font-semibold text-stone-900 line-clamp-2 mb-2">
              {product.title}
            </h3>
            <p className="text-lg font-bold text-stone-700">
              ${product.price.toFixed(2)}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
export default Home;
