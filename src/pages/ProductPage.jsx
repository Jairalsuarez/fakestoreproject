import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Loading from "../components/Loading";
import ProductDetail from "../components/ProductDetail";
import { getProductById } from "../services/api";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const item = await getProductById(id);

        if (!item) {
          throw new Error("No encontramos este producto.");
        }

        setProduct(item);
      } catch (err) {
        setProduct(null);
        setError(`No pudimos cargar el detalle del producto. ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <Loading message="Cargando detalle del producto..." />;
  }

  if (error || !product) {
    return (
      <section className="rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-slate-950">Producto no disponible</h1>
        <p className="mt-3 text-slate-600">{error}</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Volver al inicio
        </Link>
      </section>
    );
  }

  return <ProductDetail product={product} />;
}

export default ProductPage;
