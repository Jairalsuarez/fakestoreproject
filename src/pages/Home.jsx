import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import CategoryFilter from "../components/CategoryFilter";
import Loading from "../components/Loading";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useFetchProducts } from "../hooks/useFetchProducts";
import { getCategories } from "../services/api";

function Home() {
  const { categoryName } = useParams();
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [categoriesError, setCategoriesError] = useState("");
  const { products, loading, error, retry } = useFetchProducts(categoryName);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategories(await getCategories());
      } catch {
        setCategoriesError("No se pudieron cargar las categorias.");
      }
    };

    loadCategories();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query
      ? products.filter((product) => product.title.toLowerCase().includes(query))
      : products;
  }, [products, search]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <section className="rounded-[32px] border border-orange-200 bg-orange-50 p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-950">No se pudo cargar el catalogo</h2>
        <p className="mt-3 text-slate-600">{error}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-5 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Reintentar
        </button>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <section className="space-y-5 rounded-[32px] border border-slate-200 bg-slate-50/80 p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
            Aurora Market
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Explora productos de la tienda
          </h1>
        </div>

        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} activeCategory={categoryName} />

        {categoryName ? (
          <p className="text-sm text-slate-500">
            Categoria activa: <span className="font-semibold text-slate-900">{categoryName}</span>
          </p>
        ) : null}

        {categoriesError ? (
          <p className="text-sm font-medium text-orange-600">{categoriesError}</p>
        ) : null}
      </section>

      {filteredProducts.length === 0 ? (
        <section className="rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-[0_16px_50px_rgba(15,23,42,0.05)]">
          <h2 className="text-2xl font-bold text-slate-950">No hay resultados</h2>
          <p className="mt-3 text-slate-600">
            Intenta con otra busqueda o cambia de categoria.
          </p>
        </section>
      ) : (
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
                Catalogo
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950">
                Productos disponibles
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              {filteredProducts.length} producto{filteredProducts.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
