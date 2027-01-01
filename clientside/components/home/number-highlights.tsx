const stats = [["Male","12,480"],["Female","10,920"],["Registered Account","23,400"],["Couples Paired","1,860"]];

export default function NumberHighlights() {
  return <section className="bg-[var(--sage-pale)] px-6 py-12"><div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-8 text-center md:grid-cols-4">{stats.map(([label,value])=><div key={label}><p className="font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">{value}</p><p className="mt-3 text-[9px] font-bold uppercase tracking-[.2em] text-[var(--muted)]">{label}</p></div>)}</div></section>;
}
