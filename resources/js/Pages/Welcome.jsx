import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
  return (
    <>
      <Head title="Cineflow" />

      <div className="min-h-screen bg-[#0B1220] text-white flex flex-col">

        {/* Navbar */}
        <header className="flex justify-between items-center px-6 py-4 border-b border-white/10">
          <h1 className="text-xl font-semibold text-blue-400">CINEFLOW</h1>

          <div className="space-x-3">
            {auth.user ? (
              <Link href="/dashboard" className="text-sm hover:text-white/80">
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-sm hover:text-white/80">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="text-sm bg-blue-600 px-4 py-2 rounded-lg"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <div className="flex flex-1 flex-col items-center justify-center text-center px-6">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Film idarəetməsi artıq daha asan 🎬
          </h1>

          <p className="text-white/60 max-w-xl mb-6">
            Cineflow ilə filmləri əlavə et, müştəriləri idarə et və
            kirayə prosesini rahatlıqla izləməyə başla.
          </p>

          {!auth.user && (
            <div className="flex gap-4">
              <Link
                href="/register"
                className="bg-blue-600 px-6 py-3 rounded-xl font-medium"
              >
                Qeydiyyat
              </Link>

              <Link
                href="/login"
                className="border border-white/20 px-6 py-3 rounded-xl"
              >
                Giriş et
              </Link>
            </div>
          )}

        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-white/40 py-6">
          © 2026 Cineflow
        </footer>
      </div>
    </>
  );
}