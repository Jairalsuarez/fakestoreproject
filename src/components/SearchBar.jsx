function SearchBar({ value, onChange }) {
  return (
    <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3.5 shadow-sm transition focus-within:border-orange-400 focus-within:shadow-[0_0_0_4px_rgba(249,115,22,0.10)]">
      <span className="text-sm font-semibold text-slate-400">Search</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search jackets, bags or jewelry"
        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}

export default SearchBar;
