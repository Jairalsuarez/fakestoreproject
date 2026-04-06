function Loading({ message = "Cargando productos..." }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-orange-500" />
      <p className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
        {message}
      </p>
    </div>
  );
}

export default Loading;
