import { Link } from "react-router-dom";

function formatCategory(category) {
  return category.replace(/'/g, "").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function CategoryFilter({ categories, activeCategory }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        to="/"
        className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
          !activeCategory
            ? "bg-slate-950 text-white shadow-[0_10px_30px_rgba(15,23,42,0.14)]"
            : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
        }`}
      >
        All
      </Link>

      {categories.map((category) => (
        <Link
          key={category}
          to={`/category/${encodeURIComponent(category)}`}
          className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
            activeCategory === category
              ? "bg-orange-500 text-white shadow-[0_12px_30px_rgba(249,115,22,0.22)]"
              : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
          }`}
        >
          {formatCategory(category)}
        </Link>
      ))}
    </div>
  );
}

export { formatCategory };
export default CategoryFilter;
