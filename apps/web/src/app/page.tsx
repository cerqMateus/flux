export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-950">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Fundação do monorepo
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Flux</h1>
        <p className="mt-4 leading-7 text-slate-600">
          A base do frontend está pronta para receber os módulos do produto.
        </p>
      </section>
    </main>
  );
}
