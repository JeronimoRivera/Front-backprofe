import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 py-16 text-zinc-200">
      <div className="container">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-rose-800 bg-black/60 px-8 py-12 text-center shadow-[0_0_0_1px_rgba(248,113,113,0.18)]">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Mi Boleta</p>
          <h1 className="mt-8 text-4xl font-semibold text-zinc-100">Menú</h1>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Link
              href="/login"
              className="rounded-2xl border border-rose-800 bg-zinc-950/90 px-6 py-6 text-left text-lg font-semibold text-zinc-100 transition-all duration-200 ease-in-out hover:border-rose-600 hover:text-rose-100 active:translate-y-[1px]"
            >
              [ 1 ] Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="rounded-2xl border border-rose-800 bg-zinc-950/90 px-6 py-6 text-left text-lg font-semibold text-zinc-100 transition-all duration-200 ease-in-out hover:border-rose-600 hover:text-rose-100 active:translate-y-[1px]"
            >
              [ 2 ] Crear cuenta
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
