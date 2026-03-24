import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../assets/services/api";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(`${api}/products/${id}`, {
          signal: controller.signal,
        });

        if (!response.data?.id) {
          throw new Error("NOT_FOUND");
        }

        setProduct(response.data);
      } catch (fetchError) {
        if (fetchError.name === "CanceledError") {
          return;
        }

        setProduct(null);
        setError(
          "No pudimos encontrar este producto o hubo un problema al cargarlo.",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [id, retryKey]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {loading ? (
        <div className="text-center py-10 text-xl font-semibold text-stone-700">
          Cargando detalle del producto...
        </div>
      ) : null}

      {!loading && error ? (
        <div className="rounded-[2rem] border border-stone-200 bg-white px-6 py-12 text-center shadow-sm">
          <h1 className="text-2xl font-black text-stone-900">
            Producto no disponible
          </h1>
          <p className="mt-3 text-sm text-stone-500">{error}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setRetryKey((current) => current + 1)}
              className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700"
            >
              Volver al catalogo
            </button>
          </div>
        </div>
      ) : null}

      {!loading && !error && product ? (
        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm text-center">
          <div className="flex justify-start mb-6">
            <button
              onClick={() => navigate(-1)}
              className="rounded-2xl border border-stone-300 px-5 py-2 text-sm font-semibold text-stone-700"
            >
              ← Volver
            </button>
          </div>

          <img
            src={product.image}
            alt={product.title}
            className="mx-auto h-64 w-auto object-contain mb-8"
          />
          <h1 className="text-2xl font-bold text-stone-900 mb-2">
            {product.title}
          </h1>
          <p className="text-xl font-bold text-stone-700 mb-6">
            ${product.price}
          </p>
          <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
            {product.description}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default ProductPage;
