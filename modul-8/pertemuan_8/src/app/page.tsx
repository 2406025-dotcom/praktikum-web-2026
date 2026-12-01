import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <main className="w-full max-w-md rounded-lg bg-white p-8 shadow dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Praktikum Pemrograman Web
        </h1>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/register"
            className="rounded bg-black px-4 py-2 text-center font-medium text-white dark:bg-white dark:text-black"
          >
            Registrasi
          </Link>
          <Link
            href="/login"
            className="rounded border border-zinc-300 px-4 py-2 text-center font-medium text-black dark:border-zinc-700 dark:text-zinc-50"
          >
            Login
          </Link>
          <Link
            href="/dashboard/profile"
            className="rounded border border-zinc-300 px-4 py-2 text-center font-medium text-black dark:border-zinc-700 dark:text-zinc-50"
          >
            Profil (perlu login)
          </Link>
        </div>

        <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-500">
          Halaman <code>/dashboard/profile</code> akan dialihkan ke{' '}
          <code>/login</code> jika belum login.
        </p>
      </main>
    </div>
  );
}